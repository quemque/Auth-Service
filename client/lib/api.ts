import axios from 'axios'

import { getAltchaPayload } from './altcha'
import type { LoginData, RegisterData } from './schemas'

const api = axios.create({ baseURL: '/api', timeout: 10000 })

export const login = async (data: LoginData) => {
	const altcha = await getAltchaPayload()
	return api.post('/auth/login', { ...data, altcha }, { withCredentials: true })
}

export const register = async (data: RegisterData) => {
	const altcha = await getAltchaPayload()
	return api.post(
		'/auth/register',
		{ ...data, altcha },
		{ withCredentials: true }
	)
}

export const logout = () => api.post('/auth/logout')
