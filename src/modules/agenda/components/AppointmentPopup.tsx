import type { Agendamento, Paciente } from '@/shared/types'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { calcularIdade, formatDate } from '@/shared/lib/utils'
import { Phone, Mail, Calendar, Clock, X } from 'lucide-react'

interface Props {
  agendamento: Agendamento | null
  paciente: Paciente | null
  open: boolean
  onClose: () => void
}

const statusConfig: Record<string, { label: string; color: string }> = {
  agendado: { label: 'Agendado', color: 'bg-blue-100 text-blue-700' },
  confirmado: { label: 'Confirmado', color: 'bg-emerald-100 text-emerald-700' },
  em_atendimento: { label: 'Em Atendimento', color: 'bg-amber-100 text-amber-700' },
  concluido: { label: 'Concluído', color: 'bg-gray-100 text-gray-600' },
  cancelado: { label: 'Cancelado', color: 'bg-red-100 text-red-600' },
}

const tipoConfig: Record<string, { label: string }> = {
  consulta: { label: 'Consulta' },
  retorno: { label: 'Retorno' },
  procedimento: { label: 'Procedimento' },
}

export function AppointmentPopup({ agendamento, paciente, open, onClose }: Props) {
  const navigate = useNavigate()

  if (!agendamento || !paciente) return null

  const status = statusConfig[agendamento.status] ?? { label: agendamento.status, color: 'bg-gray-100 text-gray-600' }
  const tipo = tipoConfig[agendamento.tipo] ?? { label: agendamento.tipo }
  const idade = calcularIdade(paciente.dataNascimento)
  const initials = paciente.nome.split(' ').map(n => n[0]).slice(0, 2).join('')

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden rounded-2xl border-0 shadow-2xl">
        {/* Header gradient */}
        <div className="bg-gradient-to-br from-[#0f2744] to-[#1a3a5c] px-6 pt-6 pb-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
          <DialogHeader>
            <DialogTitle className="sr-only">Detalhes do Agendamento</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 ring-2 ring-white/30">
              <AvatarImage src={paciente.foto} alt={paciente.nome} />
              <AvatarFallback className="bg-emerald-500 text-white text-lg font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-white font-semibold text-lg leading-tight" style={{ fontFamily: 'Fraunces, serif' }}>
                {paciente.nome}
              </h2>
              <p className="text-white/60 text-sm mt-0.5">{idade} anos · {paciente.plano}</p>
              <div className="flex gap-2 mt-2">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                  {status.label}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/80">
                  {tipo.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 bg-[#faf9f7]">
          {/* Date/time */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <Calendar size={16} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">Data</p>
                <p className="text-sm font-medium text-gray-800">{formatDate(agendamento.data)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <Clock size={16} className="text-emerald-600 shrink-0" />
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">Horário</p>
                <p className="text-sm font-medium text-gray-800">{agendamento.horaInicio} – {agendamento.horaFim}</p>
              </div>
            </div>
          </div>

          {/* Observacoes */}
          {agendamento.observacoes && (
            <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1">Observações</p>
              <p className="text-sm text-gray-700 leading-relaxed">{agendamento.observacoes}</p>
            </div>
          )}

          {/* Contact */}
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-sm text-gray-600">
              <Phone size={14} className="text-gray-400 shrink-0" />
              <span>{paciente.telefone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-gray-600">
              <Mail size={14} className="text-gray-400 shrink-0" />
              <span>{paciente.email}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <Button
              className="flex-1 bg-[#0f2744] hover:bg-[#1a3a5c] text-white rounded-xl h-10 text-sm font-medium"
              onClick={() => {
                onClose()
                navigate(`/atendimento/${agendamento.id}`)
              }}
            >
              Iniciar Atendimento
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl h-10 text-sm font-medium"
              onClick={() => {
                onClose()
                navigate(`/paciente/${paciente.id}`)
              }}
            >
              Ver Perfil
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
