import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common'

import { AuthMethod } from '../prisma/enums.js'

import { UserService } from './user.service.js'

@Controller('users')
export class UserController {
	constructor(@Inject(UserService) private readonly userService: UserService) {}

	@Post()
	create(
		@Body()
		body: {
			email: string
			password: string
			displayName: string
			picture?: string
			method?: AuthMethod
		}
	) {
		return this.userService.create(
			body.email,
			body.password,
			body.displayName,
			body.picture ?? '',
			body.method ?? AuthMethod.CREDENTIALS,
			false
		)
	}

	@Get('by-email/:email')
	findByEmail(@Param('email') email: string) {
		return this.userService.findByEmail(email)
	}

	@Get(':id')
	findById(@Param('id') id: string) {
		return this.userService.findById(id)
	}
}
