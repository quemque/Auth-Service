import type { Db } from './db.js'

export const AuthMethod = {
	CREDENTIALS: 'CREDENTIALS',
	GOOGLE: 'GOOGLE',
	YANDEX: 'YANDEX'
} as const

export type AuthMethod = (typeof AuthMethod)[keyof typeof AuthMethod]

type UserCreate = Parameters<Db['orm']['public']['User']['create']>[0]
type DbAuthMethod = NonNullable<UserCreate['method']>

type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false
type Assert<T extends true> = T

export type _AuthMethodInSync = Assert<Equal<AuthMethod, DbAuthMethod>>
