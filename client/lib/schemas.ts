import { z } from 'zod'

export const loginSchema = z.object({
	email: z.email('Enter a valid email'),
	password: z.string().min(6, 'Enter your password')
})

export const registerSchema = z
	.object({
		name: z.string().trim().min(1, 'Name must be at least 1 characters'),
		email: z.email('Enter a valid email'),
		password: z.string().min(6, 'Password must be at least 6 characters'),
		passwordRepeat: z.string().min(6, 'Repeat your password')
	})
	.refine(d => d.password === d.passwordRepeat, {
		message: 'Passwords do not match',
		path: ['passwordRepeat']
	})

export type LoginData = z.infer<typeof loginSchema>
export type RegisterData = z.infer<typeof registerSchema>

export const loginRequestSchema = loginSchema.extend({
	altcha: z.string().min(1)
})
export const registerRequestSchema = registerSchema.extend({
	altcha: z.string().min(1)
})
