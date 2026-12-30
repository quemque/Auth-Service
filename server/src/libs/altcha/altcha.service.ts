import { Inject, Injectable } from '@nestjs/common'
import { createChallenge, verifySolution } from 'altcha-lib'
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2'
import { randomInt } from 'node:crypto'

import { ALTCHA_OPTIONS } from './altcha.constants.js'
import type { AltchaModuleOptions } from './altcha.interface.js'

@Injectable()
export class AltchaService {
	private readonly used = new Map<string, number>()

	constructor(
		@Inject(ALTCHA_OPTIONS) private readonly options: AltchaModuleOptions
	) {}

	async createChallenge() {
		const cost = this.options.cost ?? 5_000
		const ttl = this.options.expiresInSeconds ?? 300

		return await createChallenge({
			algorithm: 'PBKDF2/SHA-256',
			cost,
			counter: randomInt(cost, cost * 2),
			deriveKey,
			expiresAt: new Date(Date.now() + ttl * 1000),
			hmacSignatureSecret: this.options.hmacSignatureSecret,
			hmacKeySignatureSecret: this.options.hmacKeySignatureSecret
		})
	}

	async verify(payload: string): Promise<boolean> {
		try {
			const { challenge, solution } = JSON.parse(
				Buffer.from(payload, 'base64').toString('utf8')
			)

			const result = await verifySolution({
				challenge,
				solution,
				deriveKey,
				hmacSignatureSecret: this.options.hmacSignatureSecret,
				hmacKeySignatureSecret: this.options.hmacKeySignatureSecret
			})

			if (!result.verified) return false

			const now = Date.now()
			for (const [key, expires] of this.used) {
				if (expires <= now) this.used.delete(key)
			}

			if (this.used.has(challenge.signature)) return false
			this.used.set(challenge.signature, challenge.parameters.expiresAt * 1000)
			return true
		} catch {
			return false
		}
	}
}
