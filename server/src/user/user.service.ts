import { Injectable, NotFoundException } from '@nestjs/common'
import { hash } from 'argon2'

import { AuthMethod } from '../prisma/enums.js'
import { PrismaService } from '../prisma/prisma.service.js'

@Injectable()
export class UserService {
	constructor(private readonly prisma: PrismaService) {}

	async findById(id: string) {
		const user = await this.prisma.orm.public.User.whereUnique({ id })
			.include('accounts')
			.first()
		if (!user) {
			throw new NotFoundException(
				'User not found; please check that the entered information is correct.'
			)
		}
		return user
	}

	async findByEmail(email: string) {
		const user = await this.prisma.orm.public.User.whereUnique({ email })
			.include('accounts')
			.first()
		if (!user) {
			throw new NotFoundException(
				'User not found; please check that the entered information is correct.'
			)
		}
		return user
	}

	async create(
		email: string,
		password: string,
		displayName: string,
		picture: string,
		method: AuthMethod,
		isVerified: boolean
	) {
		const user = await this.prisma.orm.public.User.include('accounts').create({
			email,
			password: password ? await hash(password) : '',
			displayName,
			picture,
			method,
			isVerified
		})

		return user
	}
}
