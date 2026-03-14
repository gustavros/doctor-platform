import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { AtendimentoFormState } from '../types'

interface ProcedimentoFormProps {
  formState: AtendimentoFormState
  onUpdate: (partial: Partial<AtendimentoFormState>) => void
  onNext: () => void
  onPrev: () => void
}

type FormValues = {
  nome: string
  descricao: string
  materiais: string
  notas: string
}

export function ProcedimentoForm({ formState, onUpdate, onNext, onPrev }: ProcedimentoFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      nome: formState.procedimento.nome,
      descricao: formState.procedimento.descricao,
      materiais: formState.procedimento.materiais,
      notas: formState.notas,
    },
  })

  const onSubmit = (data: FormValues) => {
    onUpdate({
      procedimento: {
        nome: data.nome,
        descricao: data.descricao,
        materiais: data.materiais,
      },
      notas: data.notas,
    })
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Procedimento</h2>
        <p className="text-sm text-gray-500 mt-1">Registre os detalhes do procedimento realizado.</p>
      </div>

      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Detalhes do Procedimento</h3>
        </div>
        <div className="p-5 space-y-5">
          <div>
            <Label htmlFor="nome" className="text-sm font-medium text-gray-700 mb-1.5 block">
              Nome do Procedimento <span className="text-red-500">*</span>
            </Label>
            <Input
              id="nome"
              {...register('nome', { required: 'Campo obrigatório' })}
              placeholder="Ex: Infiltração Intra-articular"
            />
            {errors.nome && <p className="text-xs text-red-500 mt-1">{errors.nome.message}</p>}
          </div>

          <div>
            <Label htmlFor="descricao" className="text-sm font-medium text-gray-700 mb-1.5 block">
              Descrição
            </Label>
            <Textarea
              id="descricao"
              {...register('descricao')}
              placeholder="Descreva o procedimento realizado em detalhes..."
              rows={4}
              className="resize-none"
            />
          </div>

          <div>
            <Label htmlFor="materiais" className="text-sm font-medium text-gray-700 mb-1.5 block">
              Materiais Utilizados
            </Label>
            <Textarea
              id="materiais"
              {...register('materiais')}
              placeholder="Liste os materiais e insumos utilizados no procedimento..."
              rows={3}
              className="resize-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Anotações Gerais</h3>
        </div>
        <div className="p-5">
          <Textarea
            id="notas"
            {...register('notas')}
            placeholder="Observações clínicas, intercorrências, orientações pós-procedimento..."
            rows={4}
            className="resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onPrev} className="w-full sm:w-auto">
          Voltar
        </Button>
        <Button type="submit" className="w-full sm:w-auto px-8" style={{ backgroundColor: '#1e3a5f' }}>
          Próximo
        </Button>
      </div>
    </form>
  )
}
