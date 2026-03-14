import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { appointmentsMock } from '@/shared/mocks/appointments'
import { patientsMock } from '@/shared/mocks/patients'
import type { AppointmentFormData, WizardStep } from '../types'

export function useAppointment() {
  const { id } = useParams<{ id: string }>()
  const [step, setStep] = useState<WizardStep>(1)
  const [formData, setFormData] = useState<AppointmentFormData>({
    appointmentId: id ?? '',
    type: null,
    anamnesisAnswers: {},
    specifyAnswers: {},
    procedure: { nome: '', descricao: '', materiais: '' },
    notes: '',
    signature: '',
    feedback: { nota: 0, comentario: '' },
  })

  const appointment = appointmentsMock.find(a => a.id === id)
  const patient = patientsMock.find(p => p.id === appointment?.patientId)

  const nextStep = () => setStep(s => Math.min(4, s + 1) as WizardStep)
  const prevStep = () => setStep(s => Math.max(1, s - 1) as WizardStep)
  const updateForm = (partial: Partial<AppointmentFormData>) =>
    setFormData(prev => ({ ...prev, ...partial }))

  return { step, formData, appointment, patient, nextStep, prevStep, updateForm }
}
