import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { clearToken, getToken, setToken } from '@/services/token'
import { loginRequest, logoutRequest } from '../api/auth'
import { AuthContext } from '../auth-context'
import type { AuthUser } from '../types'

const USER_KEY = 'quran-portal.user'

function loadUser(): AuthUser | null {
  if (!getToken()) return null
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? 'null') as AuthUser | null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadUser)

  const login = useCallback(async (email: string, password: string) => {
    const { token, user } = await loginRequest(email, password)
    setToken(token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
    setUser(user)
  }, [])

  const logout = useCallback(() => {
    // Revoke the token server-side; the local session is cleared regardless.
    logoutRequest().catch(() => {})
    clearToken()
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
