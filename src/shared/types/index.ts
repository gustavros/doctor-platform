export type Specialty = 'Clínica Geral' | 'Cardiologia' | 'Dermatologia' | 'Ortopedia' | 'Neurologia'

export interface Patient {
  id: string
  name: string
  photo: string
  birthDate: string
  phone: string
  email: string
  cpf: string
  healthPlan: string
  about: string
  bloodType: string
  allergies: string[]
}

export type AppointmentStatus = 'agendado' | 'confirmado' | 'em_atendimento' | 'concluido' | 'cancelado'
export type AppointmentType = 'consulta' | 'retorno' | 'procedimento'

export interface Appointment {
  id: string
  patientId: string
  data: string
  startTime: string
  endTime: string
  status: AppointmentStatus
  type: AppointmentType
  notes?: string
}

export type QuestionCategory = 'identificacao' | 'avaliacao_principal' | 'avaliacao_grid' | 'geral' | 'tipo_sanguineo'

export interface AnamnesisQuestion {
  id: string
  question: string
  tipo: 'text' | 'select' | 'boolean' | 'boolean_com_especifique' | 'scale'
  options?: string[]
  category: QuestionCategory
  hasSpecify?: boolean  // if boolean_com_especifique, show a text field when answer is Sim
}

export interface AnamnesisAnswer {
  questionId: string
  answer: string | boolean | number
}

export interface MedicalVisit {
  id: string
  appointmentId: string
  patientId: string
  dataAtendimento: string
  tipo: 'anamnese' | 'procedimento'
  anamnesisAnswers?: AnamnesisAnswer[]
  procedure?: {
    nome: string
    descricao: string
    materiais?: string
  }
  notes: string
  signature?: string
  feedback?: {
    score: number
    comment?: string
  }
  status: 'em_andamento' | 'concluido'
}

export interface Doctor {
  id: string
  name: string
  crm: string
  specialty: Specialty
  photo: string
  email: string
}
