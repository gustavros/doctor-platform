import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Star, Calendar, User, ClipboardList, Stethoscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { AppointmentFormData } from '../types'
import type { Patient, Appointment } from '@/shared/types'

interface FinalizeStepProps {
  formData: AppointmentFormData
  onUpdate: (partial: Partial<AppointmentFormData>) => void
  patient?: Patient
  appointment?: Appointment
}

export function FinalizeStep({ formData, onUpdate, patient, appointment }: FinalizeStepProps) {
  const navigate = useNavigate()
  const [score, setScore] = useState(formData.feedback.nota)
  const [comment, setComment] = useState(formData.feedback.comentario)
  const [hoveredStar, setHoveredStar] = useState(0)

  const handleFinalize = () => {
    onUpdate({ feedback: { nota: score, comentario: comment } })
    navigate('/')
  }

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '-'
    return new Date(dateStr + 'T12:00:00').toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  return (
    <div className="space-y-6">
      {/* Success header */}
      <div className="text-center py-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-9 h-9 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Atendimento Concluído!</h2>
        <p className="text-sm text-gray-500 mt-1">O atendimento foi registrado com sucesso.</p>
      </div>

      {/* Summary */}
      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Resumo do Atendimento</h3>
        </div>
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Paciente</p>
              <p className="text-sm font-medium text-gray-800">{patient?.name ?? 'Não identificado'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-4 h-4 text-gray-500" />
            </div>
            <div>
              <p className="text-xs text-gray-400">Data</p>
              <p className="text-sm font-medium text-gray-800">
                {formatDate(appointment?.data)} • {appointment?.startTime} - {appointment?.endTime}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              {formData.type === 'anamnese' ? (
                <ClipboardList className="w-4 h-4 text-gray-500" />
              ) : (
                <Stethoscope className="w-4 h-4 text-gray-500" />
              )}
            </div>
            <div>
              <p className="text-xs text-gray-400">Tipo</p>
              <p className="text-sm font-medium text-gray-800 capitalize">
                {formData.type === 'anamnese' ? 'Anamnese Clínica' : `Procedimento: ${formData.procedure.nome || 'Não especificado'}`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Avaliação do Atendimento</h3>
          <p className="text-xs text-gray-400 mt-0.5">Opcional — ajuda a melhorar o serviço</p>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block">Nota</Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setScore(star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="p-1 transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 transition-colors ${
                      star <= (hoveredStar || score)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            {score > 0 && (
              <p className="text-xs text-amber-600 mt-1">
                {score === 1 ? 'Ruim' : score === 2 ? 'Regular' : score === 3 ? 'Bom' : score === 4 ? 'Muito bom' : 'Excelente'}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="comment" className="text-sm font-medium text-gray-700 mb-1.5 block">
              Comentário (opcional)
            </Label>
            <Textarea
              id="comment"
              value={comment}
              onChange={e => setComment(e.target.value)}
              placeholder="Deixe um comentário sobre o atendimento..."
              rows={3}
              className="resize-none"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <Button
          onClick={handleFinalize}
          size="lg"
          className="px-12 py-3 text-base font-semibold"
          style={{ backgroundColor: '#1e3a5f' }}
        >
          Finalizar Atendimento
        </Button>
      </div>
    </div>
  )
}
