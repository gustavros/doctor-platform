export type Especialidade = 'Clínica Geral' | 'Cardiologia' | 'Dermatologia' | 'Ortopedia' | 'Neurologia'

export interface Paciente {
  id: string
  nome: string
  foto: string
  dataNascimento: string
  telefone: string
  email: string
  cpf: string
  plano: string
  sobre: string
  bloodType: string
  alergias: string[]
}

export type StatusAgendamento = 'agendado' | 'confirmado' | 'em_atendimento' | 'concluido' | 'cancelado'
export type TipoAtendimento = 'consulta' | 'retorno' | 'procedimento'

export interface Agendamento {
  id: string
  pacienteId: string
  data: string
  horaInicio: string
  horaFim: string
  status: StatusAgendamento
  tipo: TipoAtendimento
  observacoes?: string
}

export type CategoriaPergunta = 'identificacao' | 'avaliacao_principal' | 'avaliacao_grid' | 'geral' | 'tipo_sanguineo'

export interface AnamnesePergunta {
  id: string
  pergunta: string
  tipo: 'text' | 'select' | 'boolean' | 'boolean_com_especifique' | 'scale'
  opcoes?: string[]
  categoria: CategoriaPergunta
  temEspecifique?: boolean  // if boolean_com_especifique, show a text field when answer is Sim
}

export interface AnamneseResposta {
  perguntaId: string
  resposta: string | boolean | number
}

export interface Atendimento {
  id: string
  agendamentoId: string
  pacienteId: string
  dataAtendimento: string
  tipo: 'anamnese' | 'procedimento'
  anamneseRespostas?: AnamneseResposta[]
  procedimento?: {
    nome: string
    descricao: string
    materiais?: string
  }
  notas: string
  assinatura?: string
  feedback?: {
    nota: number
    comentario?: string
  }
  status: 'em_andamento' | 'concluido'
}

export interface Medico {
  id: string
  nome: string
  crm: string
  especialidade: Especialidade
  foto: string
  email: string
}
