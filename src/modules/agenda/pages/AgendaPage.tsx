import { useState } from 'react'
import { useCalendarApp, ScheduleXCalendar } from '@schedule-x/react'
import { createViewWeek, createViewMonthGrid } from '@schedule-x/calendar'
import '@schedule-x/theme-default/dist/index.css'
import { useAgenda } from '../hooks/useAgenda'
import { AppointmentPopup } from '../components/AppointmentPopup'
import type { Agendamento } from '@/shared/types'
import type { CalendarView } from '../types'

const statusColors: Record<string, { colorName: string; lightColors: { main: string; container: string; onContainer: string } }> = {
  agendado: {
    colorName: 'agendado',
    lightColors: { main: '#3b82f6', container: '#dbeafe', onContainer: '#1e40af' },
  },
  confirmado: {
    colorName: 'confirmado',
    lightColors: { main: '#10b981', container: '#d1fae5', onContainer: '#065f46' },
  },
  em_atendimento: {
    colorName: 'em_atendimento',
    lightColors: { main: '#f59e0b', container: '#fef3c7', onContainer: '#92400e' },
  },
  concluido: {
    colorName: 'concluido',
    lightColors: { main: '#9ca3af', container: '#f3f4f6', onContainer: '#374151' },
  },
  cancelado: {
    colorName: 'cancelado',
    lightColors: { main: '#ef4444', container: '#fee2e2', onContainer: '#991b1b' },
  },
}

export function AgendaPage() {
  const { agendamentos, getPaciente } = useAgenda()
  const [_view] = useState<CalendarView>('week')
  const [selectedAgendamento, setSelectedAgendamento] = useState<Agendamento | null>(null)
  const [popupOpen, setPopupOpen] = useState(false)

  const events = agendamentos.map(ag => ({
    id: ag.id,
    title: getPaciente(ag.pacienteId)?.nome ?? 'Paciente',
    start: `${ag.data} ${ag.horaInicio}`,
    end: `${ag.data} ${ag.horaFim}`,
    calendarId: ag.status,
  }))

  const calendars = Object.fromEntries(
    Object.entries(statusColors).map(([key, val]) => [key, val])
  )

  const calendar = useCalendarApp({
    views: [createViewWeek(), createViewMonthGrid()],
    events,
    selectedDate: '2026-03-14',
    calendars,
    callbacks: {
      onEventClick: (event) => {
        const ag = agendamentos.find(a => a.id === event.id)
        if (ag) {
          setSelectedAgendamento(ag)
          setPopupOpen(true)
        }
      },
    },
  })

  const selectedPaciente = selectedAgendamento
    ? getPaciente(selectedAgendamento.pacienteId) ?? null
    : null

  return (
    <div className="h-full flex flex-col bg-[#faf9f7]">
      {/* Page header */}
      <div className="px-8 py-6 border-b border-gray-200 bg-white flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-semibold text-[#0f2744]"
            style={{ fontFamily: 'Fraunces, serif' }}
          >
            Agenda
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date('2026-03-14').toLocaleDateString('pt-BR', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Status legend */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          {Object.entries(statusColors).map(([key, val]) => (
            <div key={key} className="flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: val.lightColors.main }}
              />
              <span className="capitalize">
                {key === 'em_atendimento' ? 'Em Atendimento' : key.charAt(0).toUpperCase() + key.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div className="flex-1 overflow-auto p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full min-h-[600px]">
          <ScheduleXCalendar calendarApp={calendar} />
        </div>
      </div>

      {/* Appointment Popup */}
      <AppointmentPopup
        agendamento={selectedAgendamento}
        paciente={selectedPaciente}
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
      />
    </div>
  )
}
