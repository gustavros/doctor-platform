import { useQuery } from '@tanstack/react-query'
import { agendamentosMock } from '@/shared/mocks/agendamentos'
import { pacientesMock } from '@/shared/mocks/pacientes'

export function useAgenda() {
  const { data: agendamentos } = useQuery({
    queryKey: ['agendamentos'],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 300))
      return agendamentosMock
    },
  })

  const { data: pacientes } = useQuery({
    queryKey: ['pacientes'],
    queryFn: async () => pacientesMock,
  })

  const getPaciente = (id: string) => pacientes?.find(p => p.id === id)

  return { agendamentos: agendamentos ?? [], pacientes: pacientes ?? [], getPaciente }
}
