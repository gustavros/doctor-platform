import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock } from 'lucide-react'
import { useAppointment } from '../hooks/use-appointment'
import { WizardProgress } from './wizard-progress'
import { Step1TypeSelection } from './step1-type-selection'
import { AnamneseForm } from './anamnese-form'
import { ProcedureForm } from './procedure-form'
import { SignaturePad } from './signature-pad'
import { FinalizeStep } from './finalize-step'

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

export function AppointmentWizard() {
  const { step, formData, appointment, patient, nextStep, prevStep, updateForm } = useAppointment()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-3 py-4 sm:px-4 sm:py-8">

        {/* Patient info header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12 sm:w-14 sm:h-14">
              <AvatarImage src={patient?.photo} alt={patient?.name} />
              <AvatarFallback className="text-base font-semibold" style={{ backgroundColor: '#e0e7ef', color: '#1e3a5f' }}>
                {getInitials(patient?.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h1 className="text-lg font-bold text-gray-900 truncate">{patient?.name ?? 'Paciente não encontrado'}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                {appointment && (
                  <>
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(appointment.data)}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      {appointment.startTime} – {appointment.endTime}
                    </span>
                  </>
                )}
                {appointment?.type && (
                  <Badge variant="secondary" className="capitalize text-xs">
                    {appointment.type}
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
              <Step1TypeSelection
                formData={formData}
                onUpdate={updateForm}
                onNext={nextStep}
              />
            )}

            {step === 2 && formData.type === 'anamnese' && (
              <AnamneseForm
                formData={formData}
                onUpdate={updateForm}
                onNext={nextStep}
                onPrev={prevStep}
              />
            )}

            {step === 2 && formData.type === 'procedimento' && (
              <ProcedureForm
                formData={formData}
                onUpdate={updateForm}
                onNext={nextStep}
                onPrev={prevStep}
              />
            )}

            {step === 3 && (
              <SignaturePad
                onSign={base64 => updateForm({ signature: base64 })}
                onNext={nextStep}
                onPrev={prevStep}
                currentSignature={formData.signature}
              />
            )}

            {step === 4 && (
              <FinalizeStep
                formData={formData}
                onUpdate={updateForm}
                patient={patient}
                appointment={appointment}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
