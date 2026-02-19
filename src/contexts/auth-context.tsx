import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '@/types'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name?: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const STORAGE_KEY = 'creator_ops_user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as User
        setUser(parsed)
      }
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = useCallback(async (email: string, _password: string) => {
    // Mock auth - replace with actual API
    const mockUser: User = {
      id: '1',
      email,
      name: email.split('@')[0],
      emailVerified: true,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser))
    localStorage.setItem('access_token', 'mock-token')
    setUser(mockUser)
  }, [])

  const signup = useCallback(
    async (email: string, _password: string, name?: string) => {
      const mockUser: User = {
        id: '1',
        email,
        name: name ?? email.split('@')[0],
        emailVerified: false,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser))
      localStorage.setItem('access_token', 'mock-token')
      setUser(mockUser)
    },
    []
  )

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('access_token')
    setUser(null)
  }, [])

  const value: AuthContextValue = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
