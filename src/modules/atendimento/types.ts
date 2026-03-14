export type WizardStep = 1 | 2 | 3 | 4

export interface AtendimentoFormState {
  agendamentoId: string
  tipo: 'anamnese' | 'procedimento' | null
  anamneseRespostas: Record<string, string | boolean>
  anamneseEspecifique: Record<string, string>
  procedimento: {
    nome: string
    descricao: string
    materiais: string
  }
  notas: string
  assinatura: string
  feedback: {
    nota: number
    comentario: string
  }
}
