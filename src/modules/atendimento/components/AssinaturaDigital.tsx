import { useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { Button } from '@/components/ui/button'
import { PenLine, Trash2, CheckCircle2 } from 'lucide-react'

interface AssinaturaDigitalProps {
  onSign: (base64: string) => void
  onNext: () => void
  onPrev: () => void
  currentSignature?: string
}

export function AssinaturaDigital({ onSign, onNext, onPrev, currentSignature }: AssinaturaDigitalProps) {
  const sigRef = useRef<SignatureCanvas>(null)
  const [signed, setSigned] = useState<string | null>(currentSignature || null)
  const [isEmpty, setIsEmpty] = useState(true)

  const handleClear = () => {
    sigRef.current?.clear()
    setIsEmpty(true)
    setSigned(null)
  }

  const handleConfirm = () => {
    if (sigRef.current && !sigRef.current.isEmpty()) {
      const dataUrl = sigRef.current.toDataURL('image/png')
      setSigned(dataUrl)
      onSign(dataUrl)
    }
  }

  const handleEndStroke = () => {
    setIsEmpty(sigRef.current?.isEmpty() ?? true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Assinatura Digital</h2>
        <p className="text-sm text-gray-500 mt-1">Assine no espaço abaixo para confirmar o atendimento.</p>
      </div>

      {signed ? (
        /* Signed preview */
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span className="text-sm font-medium text-emerald-700">Assinatura confirmada</span>
          </div>
          <div className="bg-white rounded-lg border border-emerald-200 p-4 flex items-center justify-center">
            <img src={signed} alt="Assinatura" className="max-h-32 object-contain" />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setSigned(null)
              setIsEmpty(true)
            }}
            className="mt-3 text-gray-600"
          >
            <PenLine className="w-4 h-4 mr-1.5" />
            Refazer assinatura
          </Button>
        </div>
      ) : (
        /* Canvas area */
        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PenLine className="w-4 h-4 text-gray-500" />
              <h3 className="text-sm font-semibold text-gray-700">Assinar</h3>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClear}
              className="text-gray-500 hover:text-red-500 h-8 px-2"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Limpar
            </Button>
          </div>

          <div className="bg-white p-4">
            <div className="w-full max-w-lg mx-auto border-2 border-dashed border-gray-200 rounded-lg overflow-hidden">
              <SignatureCanvas
                ref={sigRef}
                penColor="#1e3a5f"
                canvasProps={{
                  width: 600,
                  height: 180,
                  className: 'w-full cursor-crosshair',
                  style: { width: '100%', height: '180px' },
                }}
                onEnd={handleEndStroke}
              />
            </div>
            <p className="text-xs text-gray-400 text-center mt-2">
              Use o mouse ou toque para assinar no espaço acima
            </p>
          </div>

          <div className="px-5 pb-4 flex justify-end">
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={isEmpty}
              style={{ backgroundColor: isEmpty ? undefined : '#1e3a5f' }}
            >
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Confirmar Assinatura
            </Button>
          </div>
        </div>
      )}

      <div className="flex justify-between pt-2">
        <Button type="button" variant="outline" onClick={onPrev}>
          Voltar
        </Button>
        <Button
          type="button"
          onClick={onNext}
          disabled={!signed}
          className="px-8"
          style={{ backgroundColor: signed ? '#1e3a5f' : undefined }}
        >
          Próximo
        </Button>
      </div>
    </div>
  )
}
