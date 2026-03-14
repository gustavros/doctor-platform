import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

const schema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

type FormData = z.infer<typeof schema>

export function LoginPage() {
  const { login } = useAuth()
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
      await login(data)
      navigate('/')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F7F5F0' }}>
      {/* Left panel — brand */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-12 relative overflow-hidden"
        style={{ background: '#0F1729' }}
      >
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#6EE7B7" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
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
            Gestão clínica inteligente para profissionais de saúde
          </h1>
          <p className="text-base" style={{ color: '#94A3B8' }}>
            Organize consultas, gerencie pacientes e assine prontuários — tudo em um só lugar.
          </p>

          {/* Feature pills */}
          <div className="mt-10 flex flex-col gap-3">
            {[
              'Agenda integrada e intuitiva',
              'Prontuários digitais com assinatura',
              'Perfis de pacientes completos',
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#10B981' }}>
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="2,6 5,9 10,3" />
                  </svg>
                </div>
                <span className="text-sm" style={{ color: '#CBD5E1' }}>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom — subtle credit */}
        <div className="relative z-10">
          <p className="text-xs" style={{ color: '#475569' }}>
            © 2026 MedFlow. Plataforma médica certificada.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-10 lg:hidden">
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
              Bem-vindo de volta
            </h2>
            <p className="text-sm" style={{ color: '#64748B' }}>
              Acesse sua conta para continuar
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email" style={{ color: '#374151', fontSize: '0.875rem', fontWeight: 500 }}>
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                autoComplete="email"
                {...register('email')}
                style={{
                  background: 'white',
                  border: errors.email ? '1.5px solid #EF4444' : '1.5px solid #E2E8F0',
                  borderRadius: '0.625rem',
                  padding: '0.65rem 0.875rem',
                  fontSize: '0.9375rem',
                  boxShadow: '0 1px 2px 0 rgba(0,0,0,0.04)',
                }}
              />
              {errors.email && (
                <p className="text-xs" style={{ color: '#EF4444' }}>{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password" style={{ color: '#374151', fontSize: '0.875rem', fontWeight: 500 }}>
                Senha
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                {...register('password')}
                style={{
                  background: 'white',
                  border: errors.password ? '1.5px solid #EF4444' : '1.5px solid #E2E8F0',
                  borderRadius: '0.625rem',
                  padding: '0.65rem 0.875rem',
                  fontSize: '0.9375rem',
                  boxShadow: '0 1px 2px 0 rgba(0,0,0,0.04)',
                }}
              />
              {errors.password && (
                <p className="text-xs" style={{ color: '#EF4444' }}>{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full mt-1 py-2.5 text-base font-medium rounded-xl transition-all"
              style={{
                background: isLoading ? '#6B7280' : '#0F1729',
                color: '#F7F5F0',
                border: 'none',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                minHeight: '2.75rem',
              }}
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: '#64748B' }}>
            Não tem uma conta?{' '}
            <Link
              to="/register"
              className="font-medium underline underline-offset-2 transition-colors hover:opacity-80"
              style={{ color: '#10B981' }}
            >
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
