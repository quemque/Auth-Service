import { Controller, Get } from '@nestjs/common'

import { AltchaService } from './altcha.service.js'

@Controller('altcha')
export class AltchaController {
	constructor(private readonly altchaService: AltchaService) {}

	@Get('challenge')
	async challenge() {
		return await this.altchaService.createChallenge()
	}
}
