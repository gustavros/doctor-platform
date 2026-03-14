export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  nome: string
  crm: string
  especialidade: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  nome: string
  crm: string
  especialidade: string
  email: string
  foto: string
}
