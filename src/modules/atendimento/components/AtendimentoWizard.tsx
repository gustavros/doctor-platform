import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock } from 'lucide-react'
import { useAtendimento } from '../hooks/useAtendimento'
import { WizardProgress } from './WizardProgress'
import { Step1TipoAtendimento } from './Step1TipoAtendimento'
import { AnamneseForm } from './AnamneseForm'
import { ProcedimentoForm } from './ProcedimentoForm'
import { AssinaturaDigital } from './AssinaturaDigital'
import { FinalizarStep } from './FinalizarStep'

function getInitials(name?: string) {
  if (!name) return '?'
  return name
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
}

function formatDate(dateStr?: string) {
  if (!dateStr) return '-'
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function AtendimentoWizard() {
  const { step, formState, agendamento, paciente, nextStep, prevStep, updateForm } = useAtendimento()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-3 py-4 sm:px-4 sm:py-8">

        {/* Patient info header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12 sm:w-14 sm:h-14">
              <AvatarImage src={paciente?.foto} alt={paciente?.nome} />
              <AvatarFallback className="text-base font-semibold" style={{ backgroundColor: '#e0e7ef', color: '#1e3a5f' }}>
                {getInitials(paciente?.nome)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-gray-900 truncate">{paciente?.nome ?? 'Paciente não encontrado'}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                {agendamento && (
                  <>
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(agendamento.data)}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      {agendamento.horaInicio} – {agendamento.horaFim}
                    </span>
                  </>
                )}
                {agendamento?.tipo && (
                  <Badge variant="secondary" className="capitalize text-xs">
                    {agendamento.tipo}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Wizard card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Progress */}
          <div className="border-b border-gray-100">
            <WizardProgress currentStep={step} />
          </div>

          {/* Step content */}
          <div className="p-4 sm:p-6">
            {step === 1 && (
              <Step1TipoAtendimento
                formState={formState}
                onUpdate={updateForm}
                onNext={nextStep}
              />
            )}

            {step === 2 && formState.tipo === 'anamnese' && (
              <AnamneseForm
                formState={formState}
                onUpdate={updateForm}
                onNext={nextStep}
                onPrev={prevStep}
              />
            )}

            {step === 2 && formState.tipo === 'procedimento' && (
              <ProcedimentoForm
                formState={formState}
                onUpdate={updateForm}
                onNext={nextStep}
                onPrev={prevStep}
              />
            )}

            {step === 3 && (
              <AssinaturaDigital
                onSign={base64 => updateForm({ assinatura: base64 })}
                onNext={nextStep}
                onPrev={prevStep}
                currentSignature={formState.assinatura}
              />
            )}

            {step === 4 && (
              <FinalizarStep
                formState={formState}
                onUpdate={updateForm}
                paciente={paciente}
                agendamento={agendamento}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
