import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const ESPECIALIDADES = [
  'Clínica Geral',
  'Cardiologia',
  'Dermatologia',
  'Endocrinologia',
  'Ginecologia',
  'Neurologia',
  'Oftalmologia',
  'Ortopedia',
  'Pediatria',
  'Psiquiatria',
  'Urologia',
  'Outra',
]

const schema = z
  .object({
    nome: z.string().min(3, 'Nome deve ter ao menos 3 caracteres'),
    crm: z.string().min(5, 'CRM inválido'),
    especialidade: z.string().min(1, 'Selecione uma especialidade'),
    email: z.string().email('E-mail inválido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirmPassword: z.string().min(6, 'Mínimo 6 caracteres'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })

type FormData = z.infer<typeof schema>

const inputStyle = (hasError: boolean) => ({
  background: 'white',
  border: hasError ? '1.5px solid #EF4444' : '1.5px solid #E2E8F0',
  borderRadius: '0.625rem',
  padding: '0.65rem 0.875rem',
  fontSize: '0.9375rem',
  boxShadow: '0 1px 2px 0 rgba(0,0,0,0.04)',
})

const labelStyle = {
  color: '#374151',
  fontSize: '0.875rem',
  fontWeight: 500,
} as const

export function RegisterPage() {
  const { register: registerUser } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      await registerUser(data)
      navigate('/')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F7F5F0' }}>
      {/* Left panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#10B981' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <span className="text-xl font-semibold" style={{ fontFamily: 'var(--font-display)', color: '#0F1729' }}>
            MedFlow
          </span>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2
              className="text-3xl font-semibold mb-2"
              style={{ fontFamily: 'var(--font-display)', color: '#0F1729' }}
            >
              Crie sua conta
            </h2>
            <p className="text-sm" style={{ color: '#64748B' }}>
              Preencha seus dados para começar
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="nome" style={labelStyle}>Nome completo</Label>
              <Input
                id="nome"
                type="text"
                placeholder="Dr. João Silva"
                autoComplete="name"
                {...register('nome')}
                style={inputStyle(!!errors.nome)}
              />
              {errors.nome && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.nome.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="crm" style={labelStyle}>CRM</Label>
              <Input
                id="crm"
                type="text"
                placeholder="CRM/SP 123456"
                {...register('crm')}
                style={inputStyle(!!errors.crm)}
              />
              {errors.crm && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.crm.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="especialidade" style={labelStyle}>Especialidade</Label>
              <select
                id="especialidade"
                {...register('especialidade')}
                style={{
                  ...inputStyle(!!errors.especialidade),
                  width: '100%',
                  appearance: 'auto',
                  fontFamily: 'var(--font-ui)',
                }}
              >
                <option value="">Selecione...</option>
                {ESPECIALIDADES.map((e) => (
                  <option key={e} value={e}>{e}</option>
                ))}
              </select>
              {errors.especialidade && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.especialidade.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" style={labelStyle}>E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                autoComplete="email"
                {...register('email')}
                style={inputStyle(!!errors.email)}
              />
              {errors.email && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.email.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password" style={labelStyle}>Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                {...register('password')}
                style={inputStyle(!!errors.password)}
              />
              {errors.password && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.password.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="confirmPassword" style={labelStyle}>Confirmar senha</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                {...register('confirmPassword')}
                style={inputStyle(!!errors.confirmPassword)}
              />
              {errors.confirmPassword && <p className="text-xs" style={{ color: '#EF4444' }}>{errors.confirmPassword.message}</p>}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-2.5 text-base font-medium rounded-xl transition-all"
              style={{
                background: isLoading ? '#6B7280' : '#0F1729',
                color: '#F7F5F0',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                minHeight: '2.75rem',
              }}
            >
              {isLoading ? 'Criando conta...' : 'Criar conta'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: '#64748B' }}>
            Já tem uma conta?{' '}
            <Link
              to="/login"
              className="font-medium underline underline-offset-2 transition-colors hover:opacity-80"
              style={{ color: '#10B981' }}
            >
              Entrar
            </Link>
          </p>
        </div>
      </div>

      {/* Right panel — brand (reversed) */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: '#0F1729' }}
      >
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid2" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#6EE7B7" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
          </svg>
        </div>

        {/* Top — logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: '#10B981' }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <span
              className="text-2xl font-semibold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              MedFlow
            </span>
          </div>
        </div>

        {/* Center — tagline */}
        <div className="relative z-10">
          <h1
            className="text-4xl font-light leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)', color: '#F7F5F0' }}
          >
            Junte-se a milhares de médicos que confiam no MedFlow
          </h1>
          <p className="text-base" style={{ color: '#94A3B8' }}>
            Cadastro rápido e seguro. Comece a usar em minutos.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            {[
              { label: 'Segurança', desc: 'Dados criptografados e em conformidade com LGPD' },
              { label: 'Suporte', desc: 'Atendimento especializado para profissionais de saúde' },
              { label: 'Integração', desc: 'Compatível com sistemas de saúde existentes' },
            ].map((item) => (
              <div key={item.label} className="flex gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: '#10B981' }}>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2,6 5,9 10,3" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: '#F1F5F9' }}>{item.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p className="text-xs" style={{ color: '#475569' }}>
            © 2026 MedFlow. Plataforma médica certificada.
          </p>
        </div>
      </div>
    </div>
  )
}
