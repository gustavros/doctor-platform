export interface LoginFormData {
  email: string
  password: string
}

export interface RegisterFormData {
  name: string
  crm: string
  specialty: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  name: string
  crm: string
  specialty: string
  email: string
  photo: string
}
