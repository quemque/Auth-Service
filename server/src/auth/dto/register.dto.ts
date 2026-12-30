import {
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	MinLength,
	Validate
} from 'class-validator'

import { IsPasswordsMatchingConstraint } from '../../libs/common/decorators/is-password-mahching-constraint.decorator.js'

export class RegisterDto {
	@IsString({ message: 'Name must be a string.' })
	@IsNotEmpty({ message: 'Name is required.' })
	name: string

	@IsString({ message: 'Email must be a string.' })
	@IsNotEmpty({ message: 'Email is required.' })
	@IsEmail({}, { message: 'Incorrect Email format.' })
	email: string

	@IsString({ message: 'Password must be a string.' })
	@IsNotEmpty({ message: 'Password is required.' })
	@MinLength(6, {
		message: 'Password must contain at least 6 characters.'
	})
	password: string

	@IsString({ message: 'Password confirmation must be a string.' })
	@IsNotEmpty({ message: 'Password confirmation field cannot be empty.' })
	@MinLength(6, {
		message: 'Password confirmation must contain at least 6 characters.'
	})
	@Validate(IsPasswordsMatchingConstraint, {
		message: 'Passwords do not match.'
	})
	passwordRepeat: string

	@IsString()
	@IsOptional()
	altcha?: string
}
