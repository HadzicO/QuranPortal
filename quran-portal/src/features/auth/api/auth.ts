import { http } from '@/services/http'
import type { AuthUser } from '../types'

export interface LoginResponse {
  token: string
  user: AuthUser
}

export function loginRequest(email: string, password: string) {
  return http<LoginResponse>('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function logoutRequest() {
  return http<{ message: string }>('/logout', { method: 'POST' })
}
