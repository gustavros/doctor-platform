import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useAgenda } from '../hooks/useAgenda'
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

const tipoConfig: Record<string, string> = {
  consulta: 'Consulta',
  retorno: 'Retorno',
  procedimento: 'Procedimento',
}

export function AgendaPage() {
  const { agendamentos, getPaciente } = useAgenda()
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState<Date>(new Date('2026-03-14'))

  // Days that have appointments (for calendar dots)
  const daysWithAppointments = agendamentos.map(
    (ag) => new Date(ag.data + 'T12:00:00')
  )

  // Filter appointments for selected day
  const agendamentosDoDia = agendamentos.filter(
    (ag) => ag.data === format(selectedDate, 'yyyy-MM-dd')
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
              {agendamentosDoDia.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                  <CalendarDays size={40} className="mb-3 opacity-40" />
                  <p className="text-sm font-medium">Nenhum agendamento neste dia</p>
                  <p className="text-xs mt-1">Selecione outro dia no calendário</p>
                </div>
              ) : (
                <ScrollArea className="h-[520px] px-4 pb-4">
                  <div className="space-y-3 pt-1">
                    {agendamentosDoDia.map((ag) => {
                      const paciente = getPaciente(ag.pacienteId)
                      if (!paciente) return null

                      const status = statusConfig[ag.status] ?? { label: ag.status, className: 'bg-gray-100 text-gray-600 border-gray-200' }
                      const tipoLabel = tipoConfig[ag.tipo] ?? ag.tipo
                      const initials = paciente.nome.split(' ').map((n) => n[0]).slice(0, 2).join('')

                      return (
                        <div
                          key={ag.id}
                          className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <Avatar className="h-11 w-11 flex-shrink-0">
                            <AvatarImage src={paciente.foto} alt={paciente.nome} />
                            <AvatarFallback className="bg-emerald-500 text-white font-semibold text-sm">
                              {initials}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="text-sm font-semibold text-slate-800 truncate">{paciente.nome}</p>
                              <Badge variant="outline" className="text-xs font-medium">
                                {tipoLabel}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <span className="text-xs text-slate-500">{ag.horaInicio} — {ag.horaFim}</span>
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${status.className}`}
                              >
                                {status.label}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <Button
                              size="sm"
                              className="bg-slate-900 hover:bg-slate-800 text-white text-xs h-8"
                              onClick={() => navigate(`/atendimento/${ag.id}`)}
                            >
                              Iniciar
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs h-8"
                              onClick={() => navigate(`/paciente/${paciente.id}`)}
                            >
                              Perfil
                            </Button>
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
