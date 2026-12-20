import { applyDecorators, UseGuards } from '@nestjs/common'

import { AltchaGuard } from './altcha.guard.js'

export const Altcha = () => applyDecorators(UseGuards(AltchaGuard))
