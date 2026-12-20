import {
	BadRequestException,
	CanActivate,
	ExecutionContext,
	Inject,
	Injectable
} from '@nestjs/common'
import type { Request } from 'express'

import { ALTCHA_OPTIONS } from './altcha.constants.js'
import type { AltchaModuleOptions } from './altcha.interface.js'
import { AltchaService } from './altcha.service.js'

@Injectable()
export class AltchaGuard implements CanActivate {
	constructor(
		private readonly altchaService: AltchaService,
		@Inject(ALTCHA_OPTIONS) private readonly options: AltchaModuleOptions
	) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const req = context.switchToHttp().getRequest<Request>()

		const { skipIf } = this.options
		const skip = typeof skipIf === 'function' ? skipIf(req) : skipIf
		if (skip) return true

		const payload = this.options.payload
			? this.options.payload(req)
			: ((req.headers['x-altcha'] as string) ?? req.body?.altcha)

		if (!payload) {
			throw new BadRequestException('Altcha payload is missing')
		}

		const ok = await this.altchaService.verify(payload)
		if (!ok) {
			throw new BadRequestException('Altcha verification failed')
		}

		return true
	}
}
