import axios from 'axios'
import { NextResponse } from 'next/server'

const API_URL = process.env.API_URL ?? 'http://localhost:4000'

export async function POST(req: Request) {
	try {
		const backend = await axios.post(`${API_URL}/auth/logout`, {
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
