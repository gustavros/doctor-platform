import { useNavigate } from 'react-router-dom'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { usePaciente } from '../hooks/usePaciente'
import { AnamneseTab } from '../components/AnamneseTab'
import { HistoricoTab } from '../components/HistoricoTab'
import { SobreTab } from '../components/SobreTab'

function calcularIdade(dataNascimento: string): number {
  const hoje = new Date()
  const nasc = new Date(dataNascimento + 'T12:00:00')
  let idade = hoje.getFullYear() - nasc.getFullYear()
  const m = hoje.getMonth() - nasc.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--
  return idade
}

function getInitials(nome: string): string {
  return nome
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

function SkeletonHero() {
  return (
    <div className="animate-pulse">
      <div className="bg-[#0f2744] px-4 sm:px-8 py-10">
        <div className="max-w-4xl mx-auto flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-white/20" />
          <div className="flex-1 space-y-3">
            <div className="h-8 bg-white/20 rounded-lg w-64" />
            <div className="h-4 bg-white/10 rounded w-40" />
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-4">
        <div className="h-10 bg-gray-200 rounded-xl w-80" />
        <div className="h-40 bg-gray-100 rounded-2xl" />
      </div>
    </div>
  )
}

export function PacientePage() {
  const navigate = useNavigate()
  const { paciente, atendimentos, perguntas } = usePaciente()

  if (!paciente) {
    return <SkeletonHero />
  }

  const idade = calcularIdade(paciente.dataNascimento)

  return (
    <div className="min-h-full bg-[#faf9f7]">
      {/* Hero section */}
      <div className="bg-[#0f2744] relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-emerald-400" />
        </div>

        <div className="relative px-4 py-6 sm:px-8 sm:py-8">
          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm mb-4 sm:mb-6 group"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar
          </button>

          <div className="max-w-4xl mx-auto flex items-center gap-4 sm:gap-6">
            <Avatar className="w-16 h-16 sm:w-24 sm:h-24 border-2 sm:border-4 border-white/20 shadow-2xl shrink-0">
              <AvatarImage src={paciente.foto} alt={paciente.nome} />
              <AvatarFallback className="text-2xl font-bold bg-emerald-600 text-white">
                {getInitials(paciente.nome)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h1
                className="text-xl sm:text-3xl font-semibold text-white leading-tight"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                {paciente.nome}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mt-2 sm:mt-3">
                <span className="text-white/70 text-sm">{idade} anos</span>

                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-200 border border-red-400/30">
                  {paciente.bloodType}
                </span>

                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                  {paciente.plano}
                </span>

                {paciente.alergias.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-200 border border-amber-400/30">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    {paciente.alergias.length} {paciente.alergias.length === 1 ? 'alergia' : 'alergias'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto px-4 py-6 sm:px-8 sm:py-8">
        <Tabs defaultValue="anamnese">
          <TabsList className="mb-6 bg-white border border-gray-200 p-1 rounded-xl shadow-sm w-full sm:w-auto">
            <TabsTrigger
              value="anamnese"
              className="flex-1 sm:flex-none rounded-lg data-[state=active]:bg-[#0f2744] data-[state=active]:text-white text-gray-600 font-medium"
            >
              Anamnese
            </TabsTrigger>
            <TabsTrigger
              value="historico"
              className="flex-1 sm:flex-none rounded-lg data-[state=active]:bg-[#0f2744] data-[state=active]:text-white text-gray-600 font-medium"
            >
              Histórico
            </TabsTrigger>
            <TabsTrigger
              value="sobre"
              className="flex-1 sm:flex-none rounded-lg data-[state=active]:bg-[#0f2744] data-[state=active]:text-white text-gray-600 font-medium"
            >
              Sobre
            </TabsTrigger>
          </TabsList>

          <TabsContent value="anamnese">
            <AnamneseTab atendimentos={atendimentos} perguntas={perguntas} />
          </TabsContent>

          <TabsContent value="historico">
            <HistoricoTab atendimentos={atendimentos} />
          </TabsContent>

          <TabsContent value="sobre">
            <SobreTab paciente={paciente} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
