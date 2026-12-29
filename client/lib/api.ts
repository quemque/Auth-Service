import axios from 'axios'

import type { LoginData, RegisterData } from './schemas'

const api = axios.create({ baseURL: '/api', timeout: 10000 })

export const login = (data: LoginData) => api.post('/auth/login', data)
export const register = (data: RegisterData) => api.post('/auth/register', data)
export const logout = () => api.post('/auth/logout')
