import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { pacientesMock } from '@/shared/mocks/pacientes'
import { atendimentosMock, anamnesePerguntas } from '@/shared/mocks/anamnese'

export function usePaciente() {
  const { id } = useParams<{ id: string }>()

  const { data: paciente } = useQuery({
    queryKey: ['paciente', id],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 200))
      return pacientesMock.find(p => p.id === id) ?? null
    },
  })

  const { data: atendimentos } = useQuery({
    queryKey: ['atendimentos', id],
    queryFn: async () => atendimentosMock.filter(a => a.pacienteId === id),
  })

  const perguntas = anamnesePerguntas

  return { paciente, atendimentos: atendimentos ?? [], perguntas }
}
