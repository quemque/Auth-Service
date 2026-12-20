import { DynamicModule, Global, Module } from '@nestjs/common'

import { ALTCHA_OPTIONS } from './altcha.constants.js'
import { AltchaController } from './altcha.controller.js'
import { AltchaGuard } from './altcha.guard.js'
import type { AltchaModuleAsyncOptions } from './altcha.interface.js'
import { AltchaService } from './altcha.service.js'

@Global()
@Module({})
export class AltchaModule {
	static forRootAsync(options: AltchaModuleAsyncOptions): DynamicModule {
		return {
			module: AltchaModule,
			imports: options.imports ?? [],
			controllers: [AltchaController],
			providers: [
				{
					provide: ALTCHA_OPTIONS,
					useFactory: options.useFactory,
					inject: options.inject ?? []
				},
				AltchaService,
				AltchaGuard
			],
			exports: [AltchaService, AltchaGuard, ALTCHA_OPTIONS]
		}
	}
}
