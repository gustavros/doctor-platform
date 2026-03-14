import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { patientsMock } from '@/shared/mocks/patients'
import { medicalVisitsMock, anamnesePerguntas } from '@/shared/mocks/anamnese'

export function usePatient() {
  const { id } = useParams<{ id: string }>()

  const { data: patient } = useQuery({
    queryKey: ['patient', id],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 200))
      return patientsMock.find(p => p.id === id) ?? null
    },
  })

  const { data: visits } = useQuery({
    queryKey: ['visits', id],
    queryFn: async () => medicalVisitsMock.filter(a => a.patientId === id),
  })

  const questions = anamnesePerguntas

  return { patient, visits: visits ?? [], questions }
}
