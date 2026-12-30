'use client'

import { solveChallenge } from 'altcha-lib'
import { deriveKey } from 'altcha-lib/algorithms/web/pbkdf2'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'

export async function getAltchaPayload(): Promise<string> {
	const res = await fetch(`${API_URL}/altcha/challenge`, {
		credentials: 'include'
	})
	if (!res.ok) throw new Error(`Altcha challenge HTTP ${res.status}`)

	const challenge = await res.json()
	const solution = await solveChallenge({ challenge, deriveKey })
	if (!solution) throw new Error('Altcha: solution not found')

	return btoa(JSON.stringify({ challenge, solution }))
}
