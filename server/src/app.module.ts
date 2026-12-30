import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'

import { AuthModule } from './auth/auth.module.js'
import { getAltchaConfig } from './libs/altcha/altcha.config.js'
import { AltchaModule } from './libs/altcha/altcha.module.js'
import { IS_DEV_ENV } from './libs/common/utils/is-dev.util.js'
import { PrismaModule } from './prisma/prisma.module.js'
import { UserModule } from './user/user.module.js'
import { ProviderModule } from './provider/provider.module.js';

@Module({
	imports: [
		ConfigModule.forRoot({
			ignoreEnvFile: !IS_DEV_ENV,
			isGlobal: true,
			expandVariables: true
		}),
		AltchaModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: getAltchaConfig,
			inject: [ConfigService]
		}),
		PrismaModule,
		AuthModule,
		UserModule,
		ProviderModule
	]
})
export class AppModule {}
