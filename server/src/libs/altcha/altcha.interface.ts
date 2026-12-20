import type { ModuleMetadata } from '@nestjs/common'
import type { Request } from 'express'

export interface AltchaModuleOptions {
	/** Секрет для подписи challenge */
	hmacSignatureSecret: string
	/** Необязательный второй секрет, включает быструю проверку */
	hmacKeySignatureSecret?: string
	/** Сложность (итерации PBKDF2). По умолчанию 5000 */
	cost?: number
	/** Время жизни challenge в секундах. По умолчанию 300 */
	expiresInSeconds?: number
	/** Откуда брать payload. По умолчанию header `x-altcha` или body.altcha */
	payload?: (req: Request) => string | undefined
	/** Пропускать проверку (например, в dev) */
	skipIf?: boolean | ((req: Request) => boolean)
}

export interface AltchaModuleAsyncOptions extends Pick<
	ModuleMetadata,
	'imports'
> {
	inject?: any[]
	useFactory: (
		...args: any[]
	) => Promise<AltchaModuleOptions> | AltchaModuleOptions
}
