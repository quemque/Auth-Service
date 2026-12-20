import { Controller, Get, HttpCode, HttpStatus, Inject } from '@nestjs/common'

import { Authorization } from '../auth/decorators/auth.decorator.js'
import { Authorized } from '../auth/decorators/authorized.decorator.js'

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
}
