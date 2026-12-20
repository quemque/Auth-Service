import {
	Controller,
	Get,
	HttpCode,
	HttpStatus,
	Inject,
	Param
} from '@nestjs/common'

import { Authorization } from '../auth/decorators/auth.decorator.js'
import { Authorized } from '../auth/decorators/authorized.decorator.js'
import { UserRole } from '../prisma/enums.js'

import { UserService } from './user.service.js'

@Controller('users')
export class UserController {
	constructor(@Inject(UserService) private readonly userService: UserService) {}

	@Authorization()
	@HttpCode(HttpStatus.OK)
	@Get('profile')
	async findProfile(@Authorized('id') userId: string) {
		return this.userService.findById(userId)
	}

	@Authorization(UserRole.ADMIN)
	@HttpCode(HttpStatus.OK)
	@Get('by-id/:id')
	async findById(@Param('id') id: string) {
		return this.userService.findById(id)
	}
}
