import axios from 'axios'
import { NextResponse } from 'next/server'

import { registerSchema } from '@/lib/schemas'

const API_URL = process.env.API_URL ?? 'http://localhost:4000'

export async function POST(req: Request) {
	const body = await req.json().catch(() => null)

	if (!registerSchema.safeParse(body).success) {
		return NextResponse.json({ message: 'Invalid data' }, { status: 400 })
	}

	try {
		const backend = await axios.post(`${API_URL}/auth/register`, body, {
			headers: {
				cookie: req.headers.get('cookie') ?? '',
				'user-agent': req.headers.get('user-agent') ?? ''
			},
			timeout: 8000,
			validateStatus: () => true
		})

		const data = backend.data
		const res = NextResponse.json(
			Array.isArray(data?.message)
				? { ...data, message: data.message.join(', ') }
				: data,
			{ status: backend.status }
		)

		for (const cookie of backend.headers['set-cookie'] ?? []) {
			res.headers.append('set-cookie', cookie)
		}

		return res
	} catch {
		return NextResponse.json(
			{ message: 'Server is unavailable' },
			{ status: 502 }
		)
	}
}
