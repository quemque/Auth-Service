import type { UserService } from './user.service.js'

export type User = Awaited<ReturnType<UserService['findById']>>
