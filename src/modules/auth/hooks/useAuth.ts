import { useState, useCallback } from 'react'
import type { AuthUser, LoginFormData, RegisterFormData } from '../types'

const STORAGE_KEY = 'doctor_user'

const mockDoctor: AuthUser = {
  id: 'med-001',
  nome: 'Dr. Rafael Mendes',
  crm: 'CRM/SP 123456',
  especialidade: 'Clínica Geral',
  email: 'rafael@clinica.com',
  foto: 'https://i.pravatar.cc/150?img=12',
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) as AuthUser : null
    } catch {
      return null
    }
  })

  const login = useCallback(async (_data: LoginFormData): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 800))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockDoctor))
    setUser(mockDoctor)
  }, [])

  const register = useCallback(async (data: RegisterFormData): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const newUser: AuthUser = {
      id: 'med-' + Date.now(),
      nome: data.nome,
      crm: data.crm,
      especialidade: data.especialidade,
      email: data.email,
      foto: 'https://i.pravatar.cc/150?img=12',
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    setUser(newUser)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }, [])

  return { user, isAuthenticated: !!user, login, register, logout }
}
