import { Check } from 'lucide-react'
import type { WizardStep } from '../types'

interface WizardProgressProps {
  currentStep: WizardStep
}

const steps = [
  { number: 1, label: 'Tipo' },
  { number: 2, label: 'Formulário' },
  { number: 3, label: 'Assinatura' },
  { number: 4, label: 'Concluído' },
]

export function WizardProgress({ currentStep }: WizardProgressProps) {
  return (
    <div className="flex items-center justify-between px-4 py-4 sm:px-6">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.number
        const isActive = currentStep === step.number

        return (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all
                  ${isCompleted
                    ? 'bg-emerald-500 text-white'
                    : isActive
                      ? 'bg-navy-800 text-white ring-2 ring-offset-2 ring-blue-900'
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }
                `}
                style={isActive ? { backgroundColor: '#1e3a5f' } : undefined}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <span>{step.number}</span>
                )}
              </div>
              <span
                className={`hidden sm:block mt-2 text-xs font-medium whitespace-nowrap ${
                  isActive ? 'text-blue-900' : isCompleted ? 'text-emerald-600' : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
              {isActive && (
                <span className="sm:hidden mt-1 text-xs font-medium text-blue-900 whitespace-nowrap">
                  {step.label}
                </span>
              )}
            </div>

            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 sm:w-24 transition-all ${
                  currentStep > step.number ? 'bg-emerald-500' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
