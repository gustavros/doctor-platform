import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { agendamentosMock } from '@/shared/mocks/agendamentos'
import { pacientesMock } from '@/shared/mocks/pacientes'
import type { AtendimentoFormState, WizardStep } from '../types'

export function useAtendimento() {
  const { id } = useParams<{ id: string }>()
  const [step, setStep] = useState<WizardStep>(1)
  const [formState, setFormState] = useState<AtendimentoFormState>({
    agendamentoId: id ?? '',
    tipo: null,
    anamneseRespostas: {},
    anamneseEspecifique: {},
    procedimento: { nome: '', descricao: '', materiais: '' },
    notas: '',
    assinatura: '',
    feedback: { nota: 0, comentario: '' },
  })

  const agendamento = agendamentosMock.find(a => a.id === id)
  const paciente = pacientesMock.find(p => p.id === agendamento?.pacienteId)

  const nextStep = () => setStep(s => Math.min(4, s + 1) as WizardStep)
  const prevStep = () => setStep(s => Math.max(1, s - 1) as WizardStep)
  const updateForm = (partial: Partial<AtendimentoFormState>) =>
    setFormState(prev => ({ ...prev, ...partial }))

  return { step, formState, agendamento, paciente, nextStep, prevStep, updateForm }
}
