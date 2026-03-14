import { useQuery } from '@tanstack/react-query'
import { appointmentsMock } from '@/shared/mocks/appointments'
import { patientsMock } from '@/shared/mocks/patients'

export function useAgenda() {
  const { data: appointments } = useQuery({
    queryKey: ['appointments'],
    queryFn: async () => {
      await new Promise(r => setTimeout(r, 300))
      return appointmentsMock
    },
  })

  const { data: patients } = useQuery({
    queryKey: ['patients'],
    queryFn: async () => patientsMock,
  })

  const getPatient = (id: string) => patients?.find(p => p.id === id)

  return { appointments: appointments ?? [], patients: patients ?? [], getPatient }
}
