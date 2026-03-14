import { useForm, Controller } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { anamnesePerguntas } from '@/shared/mocks/anamnese'
import type { AtendimentoFormState } from '../types'

interface AnamneseFormProps {
  formState: AtendimentoFormState
  onUpdate: (partial: Partial<AtendimentoFormState>) => void
  onNext: () => void
  onPrev: () => void
}

type FormValues = {
  respostas: Record<string, string>
  especifique: Record<string, string>
}

const avaliacaoPrincipal = anamnesePerguntas.filter(p => p.categoria === 'avaliacao_principal')
const avaliacaoGrid = anamnesePerguntas.filter(p => p.categoria === 'avaliacao_grid')
const geralPerguntas = anamnesePerguntas.filter(p => p.categoria === 'geral')
const tipoSanguineoPerguntas = anamnesePerguntas.filter(p => p.categoria === 'tipo_sanguineo')

export function AnamneseForm({ formState, onUpdate, onNext, onPrev }: AnamneseFormProps) {
  const { control, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: {
      respostas: Object.fromEntries(
        Object.entries(formState.anamneseRespostas).map(([k, v]) => [k, String(v)])
      ),
      especifique: { ...formState.anamneseEspecifique },
    },
  })

  const watchedRespostas = watch('respostas')

  const onSubmit = (data: FormValues) => {
    const anamneseRespostas: Record<string, string | boolean> = {}
    for (const [key, val] of Object.entries(data.respostas)) {
      if (val === 'true') anamneseRespostas[key] = true
      else if (val === 'false') anamneseRespostas[key] = false
      else anamneseRespostas[key] = val
    }
    onUpdate({
      anamneseRespostas,
      anamneseEspecifique: data.especifique,
    })
    onNext()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Anamnese Clínica</h2>
        <p className="text-sm text-gray-500 mt-1">Preencha todas as informações de saúde do paciente.</p>
      </div>

      {/* AVALIAÇÃO PRINCIPAL */}
      <section className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Avaliação Principal</h3>
          <p className="text-xs text-gray-400 mt-0.5">Marque Sim ou Não e especifique quando necessário</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {avaliacaoPrincipal.map((pergunta, idx) => {
            const isSimSelected = watchedRespostas?.[pergunta.id] === 'true'
            const isEven = idx % 2 === 0
            return (
              <div key={pergunta.id} className={`p-4 ${isEven ? 'border-b border-gray-100' : 'border-b border-gray-100'} last:border-b-0`}>
                <p className="text-sm font-medium text-gray-800 mb-2">{pergunta.pergunta}</p>
                <Controller
                  name={`respostas.${pergunta.id}`}
                  control={control}
                  render={({ field }) => (
                    <div className="flex gap-4">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          value="true"
                          checked={field.value === 'true'}
                          onChange={() => field.onChange('true')}
                          className="w-4 h-4 accent-emerald-500"
                        />
                        <span className="text-sm text-gray-700">Sim</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="radio"
                          value="false"
                          checked={field.value === 'false'}
                          onChange={() => field.onChange('false')}
                          className="w-4 h-4 accent-emerald-500"
                        />
                        <span className="text-sm text-gray-700">Não</span>
                      </label>
                    </div>
                  )}
                />
                {pergunta.temEspecifique && isSimSelected && (
                  <Controller
                    name={`especifique.${pergunta.id}`}
                    control={control}
                    render={({ field }) => (
                      <div className="mt-2">
                        <input
                          {...field}
                          type="text"
                          placeholder="Especifique..."
                          className="w-full text-sm border border-gray-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                        />
                      </div>
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* AVALIAÇÃO GRID */}
      <section className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Condições de Saúde</h3>
          <p className="text-xs text-gray-400 mt-0.5">Marque Sim ou Não para cada condição</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-0 divide-y divide-gray-100">
          {avaliacaoGrid.map((pergunta) => (
            <div key={pergunta.id} className="p-3 border-r border-gray-100 last:border-r-0">
              <p className="text-xs font-medium text-gray-700 mb-1.5">{pergunta.pergunta}</p>
              <Controller
                name={`respostas.${pergunta.id}`}
                control={control}
                render={({ field }) => (
                  <div className="flex gap-3">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        value="true"
                        checked={field.value === 'true'}
                        onChange={() => field.onChange('true')}
                        className="w-3.5 h-3.5 accent-emerald-500"
                      />
                      <span className="text-xs text-gray-600">Sim</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        value="false"
                        checked={field.value === 'false'}
                        onChange={() => field.onChange('false')}
                        className="w-3.5 h-3.5 accent-emerald-500"
                      />
                      <span className="text-xs text-gray-600">Não</span>
                    </label>
                  </div>
                )}
              />
            </div>
          ))}
        </div>
      </section>

      {/* TIPO SANGUÍNEO */}
      <section className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Tipo Sanguíneo</h3>
        </div>
        <div className="p-5">
          {tipoSanguineoPerguntas.map(pergunta => (
            <div key={pergunta.id}>
              <Label className="text-sm font-medium text-gray-700 mb-2 block">{pergunta.pergunta}</Label>
              <Controller
                name={`respostas.${pergunta.id}`}
                control={control}
                render={({ field }) => (
                  <div className="flex flex-wrap gap-2">
                    {pergunta.opcoes?.map(opcao => (
                      <button
                        key={opcao}
                        type="button"
                        onClick={() => field.onChange(opcao)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          field.value === opcao
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-gray-200 text-gray-700 hover:border-gray-300 bg-white'
                        }`}
                      >
                        {opcao}
                      </button>
                    ))}
                  </div>
                )}
              />
            </div>
          ))}
        </div>
      </section>

      {/* GERAL */}
      <section className="rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-5 py-3 bg-gray-50 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Informações Adicionais</h3>
        </div>
        <div className="p-5 space-y-4">
          {geralPerguntas.map(pergunta => (
            <div key={pergunta.id}>
              <Label htmlFor={pergunta.id} className="text-sm font-medium text-gray-700 mb-2 block">
                {pergunta.pergunta}
              </Label>
              <Controller
                name={`respostas.${pergunta.id}`}
                control={control}
                render={({ field }) => (
                  <Textarea
                    id={pergunta.id}
                    {...field}
                    placeholder="Descreva aqui..."
                    rows={3}
                    className="resize-none"
                  />
                )}
              />
            </div>
          ))}

          {/* Anotações gerais */}
          <div>
            <Label htmlFor="notas" className="text-sm font-medium text-gray-700 mb-2 block">
              Anotações do Profissional
            </Label>
            <Textarea
              id="notas"
              placeholder="Observações clínicas, orientações, diagnóstico..."
              rows={3}
              className="resize-none"
              defaultValue={formState.notas}
              onChange={e => onUpdate({ notas: e.target.value })}
            />
          </div>
        </div>
      </section>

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
