export type WizardStep = 1 | 2 | 3 | 4

export interface AppointmentFormData {
  appointmentId: string
  type: 'anamnese' | 'procedimento' | null
  anamnesisAnswers: Record<string, string | boolean>
  specifyAnswers: Record<string, string>
  procedure: {
    nome: string
    descricao: string
    materiais: string
  }
  notes: string
  signature: string
  feedback: {
    nota: number
    comentario: string
  }
}
