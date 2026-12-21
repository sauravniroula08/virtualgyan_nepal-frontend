import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { currentUser, login as loginRequest, logout as logoutRequest } from '../services/authApi'
import { setAccessToken } from '../services/api'
import { AuthContext } from './auth-context'
import type { AuthenticatedUser } from '../types'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [loading, setLoading] = useState(true)
  const sessionRevision = useRef(0)

  const clearSession = useCallback(() => {
    setUser(null)
    setAccessToken(null)
  }, [])

  useEffect(() => {
    const onUnauthorized = () => clearSession()
    window.addEventListener('virtualgyan:unauthorized', onUnauthorized)
    const revision = sessionRevision.current
    currentUser()
      .then((authenticatedUser) => {
        if (sessionRevision.current === revision) setUser(authenticatedUser)
      })
      .catch(() => {
        if (sessionRevision.current === revision) clearSession()
      })
      .finally(() => setLoading(false))
    return () => window.removeEventListener('virtualgyan:unauthorized', onUnauthorized)
  }, [clearSession])

  const signIn = useCallback(async (email: string, password: string, remember: boolean) => {
    sessionRevision.current += 1
    const authenticatedUser = await loginRequest(email, password, remember)
    if (authenticatedUser.role !== 'admin') {
      await logoutRequest().catch(() => undefined)
      throw new Error('This account does not have administrator access.')
    }
    setUser(authenticatedUser)
  }, [])

  const signInStudent = useCallback(async (identifier: string, password: string, remember: boolean) => {
    sessionRevision.current += 1
    const authenticatedUser = await loginRequest(identifier, password, remember, 'student')
    if (authenticatedUser.role !== 'student') {
      await logoutRequest().catch(() => undefined)
      throw new Error('This account does not have student access.')
    }
    setUser(authenticatedUser)
  }, [])

  const signOut = useCallback(async () => {
    sessionRevision.current += 1
    try {
      await logoutRequest()
    } finally {
      clearSession()
    }
  }, [clearSession])

  const value = useMemo(() => ({ user, loading, signIn, signInStudent, signOut }), [user, loading, signIn, signInStudent, signOut])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
