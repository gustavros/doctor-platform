import { ClipboardList, Stethoscope } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AtendimentoFormState } from '../types'

interface Step1Props {
  formState: AtendimentoFormState
  onUpdate: (partial: Partial<AtendimentoFormState>) => void
  onNext: () => void
}

export function Step1TipoAtendimento({ formState, onUpdate, onNext }: Step1Props) {
  const { tipo } = formState

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Tipo de Atendimento</h2>
        <p className="text-sm text-gray-500 mt-1">Selecione o tipo de atendimento que será realizado.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Anamnese Card */}
        <button
          type="button"
          onClick={() => onUpdate({ tipo: 'anamnese' })}
          className={`
            group relative flex flex-col items-start p-6 rounded-xl border-2 text-left transition-all cursor-pointer
            ${tipo === 'anamnese'
              ? 'border-emerald-500 bg-emerald-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }
          `}
        >
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${
              tipo === 'anamnese' ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
            }`}
          >
            <ClipboardList className="w-6 h-6" />
          </div>
          <h3 className={`font-semibold text-lg mb-1 ${tipo === 'anamnese' ? 'text-emerald-800' : 'text-gray-800'}`}>
            Anamnese
          </h3>
          <p className="text-sm text-gray-500">
            Ficha de avaliação clínica completa com histórico médico do paciente, condições de saúde e informações relevantes.
          </p>
          {tipo === 'anamnese' && (
            <span className="absolute top-4 right-4 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 12 12">
                <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
        </button>

        {/* Procedimento Card */}
        <button
          type="button"
          onClick={() => onUpdate({ tipo: 'procedimento' })}
          className={`
            group relative flex flex-col items-start p-6 rounded-xl border-2 text-left transition-all cursor-pointer
            ${tipo === 'procedimento'
              ? 'border-blue-600 bg-blue-50 shadow-md'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
            }
          `}
          style={tipo === 'procedimento' ? { borderColor: '#1e3a5f', backgroundColor: '#eff6ff' } : undefined}
        >
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-colors ${
              tipo === 'procedimento' ? 'text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
            }`}
            style={tipo === 'procedimento' ? { backgroundColor: '#1e3a5f' } : undefined}
          >
            <Stethoscope className="w-6 h-6" />
          </div>
          <h3
            className={`font-semibold text-lg mb-1 ${tipo === 'procedimento' ? '' : 'text-gray-800'}`}
            style={tipo === 'procedimento' ? { color: '#1e3a5f' } : undefined}
          >
            Procedimento
          </h3>
          <p className="text-sm text-gray-500">
            Registro de procedimento médico realizado: nome, descrição, materiais utilizados e anotações clínicas.
          </p>
          {tipo === 'procedimento' && (
            <span
              className="absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#1e3a5f' }}
            >
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 12 12">
                <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          )}
        </button>
      </div>

      <div className="flex justify-end pt-2">
        <Button
          onClick={onNext}
          disabled={!tipo}
          className="px-8"
          style={{ backgroundColor: tipo ? '#1e3a5f' : undefined }}
        >
          Próximo
        </Button>
      </div>
    </div>
  )
}
