import { createContext, useContext } from 'react'
import type { AuthenticatedUser } from '../types'

export interface AuthContextValue {
  user: AuthenticatedUser | null
  loading: boolean
  signIn: (email: string, password: string, remember: boolean) => Promise<void>
  signInStudent: (identifier: string, password: string, remember: boolean) => Promise<void>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
