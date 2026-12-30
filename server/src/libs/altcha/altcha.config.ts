import { ConfigService } from '@nestjs/config'

import { isDev } from '../common/utils/is-dev.util.js'

import type { AltchaModuleOptions } from './altcha.interface.js'

export const getAltchaConfig = async (
	configService: ConfigService
): Promise<AltchaModuleOptions> => ({
	hmacSignatureSecret: configService.getOrThrow<string>('ALTCHA_HMAC_SECRET'),
	hmacKeySignatureSecret: configService.get<string>('ALTCHA_HMAC_KEY_SECRET'),
	cost: 5_000,
	expiresInSeconds: 300,
	payload: req => (req.headers['x-altcha'] as string) ?? req.body?.altcha,
	skipIf: isDev(configService) //false for production
})
