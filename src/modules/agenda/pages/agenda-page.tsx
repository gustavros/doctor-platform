import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useAgenda } from '../hooks/use-agenda'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CalendarDays } from 'lucide-react'

const statusConfig: Record<string, { label: string; className: string }> = {
  agendado: { label: 'Agendado', className: 'bg-blue-100 text-blue-700 border-blue-200' },
  confirmado: { label: 'Confirmado', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  em_atendimento: { label: 'Em Atendimento', className: 'bg-amber-100 text-amber-700 border-amber-200' },
  concluido: { label: 'Concluído', className: 'bg-gray-100 text-gray-600 border-gray-200' },
  cancelado: { label: 'Cancelado', className: 'bg-red-100 text-red-600 border-red-200' },
}

const typeConfig: Record<string, string> = {
  consulta: 'Consulta',
  retorno: 'Retorno',
  procedimento: 'Procedimento',
}

export function AgendaPage() {
  const { appointments, getPatient } = useAgenda()
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date('2026-03-14'))

  // Days that have appointments (for calendar dots)
  const daysWithAppointments = appointments.map(
    (appt) => new Date(appt.data + 'T12:00:00')
  )

  // Filter appointments for selected day
  const appointmentsForDay = appointments.filter(
    (appt) => appt.data === format(selectedDate, 'yyyy-MM-dd')
  )

  const formattedDate = format(selectedDate, "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR })

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Calendar */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-slate-800">Calendário</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                modifiers={{ hasAppointment: daysWithAppointments }}
                modifiersClassNames={{ hasAppointment: 'has-appointment' }}
                locale={ptBR}
                className="rounded-md border-0"
              />
            </CardContent>
          </Card>
        </div>

        {/* Right: Appointment list */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold text-slate-800 capitalize">
                Agendamentos — {formattedDate}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {appointmentsForDay.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                  <CalendarDays size={40} className="mb-3 opacity-40" />
                  <p className="text-sm font-medium">Nenhum agendamento neste dia</p>
                  <p className="text-xs mt-1">Selecione outro dia no calendário</p>
                </div>
              ) : (
                <ScrollArea className="max-h-[60vh] md:max-h-[520px] px-4 pb-4">
                  <div className="space-y-3 pt-1">
                    {appointmentsForDay.map((appt) => {
                      const patient = getPatient(appt.patientId)
                      if (!patient) return null

                      const status = statusConfig[appt.status] ?? { label: appt.status, className: 'bg-gray-100 text-gray-600 border-gray-200' }
                      const typeLabel = typeConfig[appt.type] ?? appt.type
                      const initials = patient.name.split(' ').map((n) => n[0]).slice(0, 2).join('')

                      return (
                        <div key={appt.id} className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm sm:flex sm:items-center">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 flex-shrink-0">
                              <AvatarImage src={patient.photo} alt={patient.name} />
                              <AvatarFallback className="bg-emerald-500 text-white font-semibold text-sm">
                                {initials}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <p className="text-sm font-semibold text-slate-800">{patient.name}</p>
                                <Badge variant="outline" className="text-xs">{typeLabel}</Badge>
                              </div>
                              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                                <span className="text-xs text-slate-500">{appt.startTime} — {appt.endTime}</span>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${status.className}`}>
                                  {status.label}
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* Buttons: full width on mobile, inline on sm+ */}
                          <div className="flex gap-2 mt-3 sm:mt-0 sm:ml-auto sm:flex-shrink-0">
                            <Button size="sm" className="flex-1 sm:flex-none bg-slate-900 hover:bg-slate-800 text-white text-xs h-8"
                              onClick={() => navigate(`/atendimento/${appt.id}`)}>Iniciar</Button>
                            <Button size="sm" variant="outline" className="flex-1 sm:flex-none text-xs h-8"
                              onClick={() => navigate(`/paciente/${patient.id}`)}>Perfil</Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
