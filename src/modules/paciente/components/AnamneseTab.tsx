import type { Atendimento, AnamnesePergunta, CategoriaPergunta } from '@/shared/types'

interface AnamneseTabProps {
  atendimentos: Atendimento[]
  perguntas: AnamnesePergunta[]
}

const categoriaTitles: Record<CategoriaPergunta, string> = {
  identificacao: 'Identificação',
  avaliacao_principal: 'Avaliação Principal',
  avaliacao_grid: 'Avaliação Geral',
  geral: 'Observações Gerais',
  tipo_sanguineo: 'Tipo Sanguíneo',
}

const categoriaOrder: CategoriaPergunta[] = [
  'avaliacao_principal',
  'avaliacao_grid',
  'geral',
  'tipo_sanguineo',
  'identificacao',
]

export function AnamneseTab({ atendimentos, perguntas }: AnamneseTabProps) {
  const anamneseAtendimentos = atendimentos
    .filter(a => a.tipo === 'anamnese' && a.anamneseRespostas)
    .sort((a, b) => b.dataAtendimento.localeCompare(a.dataAtendimento))

  const latest = anamneseAtendimentos[0]

  if (!latest) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-[#0f2744] font-medium">Nenhuma anamnese registrada</p>
        <p className="text-sm text-gray-500 mt-1">As respostas aparecerão aqui após o primeiro atendimento.</p>
      </div>
    )
  }

  const respostasMap = new Map(
    (latest.anamneseRespostas ?? []).map(r => [r.perguntaId, r.resposta])
  )

  // Group perguntas by categoria
  const grouped = new Map<CategoriaPergunta, AnamnesePergunta[]>()
  for (const p of perguntas) {
    if (!grouped.has(p.categoria)) grouped.set(p.categoria, [])
    grouped.get(p.categoria)!.push(p)
  }

  const date = new Date(latest.dataAtendimento + 'T12:00:00')
  const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Anamnese mais recente: <span className="font-medium text-[#0f2744]">{dateStr}</span>
        </p>
        {anamneseAtendimentos.length > 1 && (
          <p className="text-xs text-gray-400">{anamneseAtendimentos.length} registros no total</p>
        )}
      </div>

      {categoriaOrder.map(cat => {
        const cats = grouped.get(cat)
        if (!cats || cats.length === 0) return null

        const hasAnswers = cats.some(p => respostasMap.has(p.id))
        if (!hasAnswers) return null

        return (
          <div key={cat} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-50 bg-gray-50/50">
              <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">
                {categoriaTitles[cat]}
              </h3>
            </div>

            {cat === 'avaliacao_grid' ? (
              <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cats.map(p => {
                  const resposta = respostasMap.get(p.id)
                  if (resposta === undefined) return null
                  const isSim = resposta === true
                  return (
                    <div key={p.id} className="flex items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-700 flex-1">{p.pergunta}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                        isSim
                          ? 'bg-red-50 text-red-700 border border-red-100'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}>
                        {isSim ? 'Sim' : 'Não'}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {cats.map(p => {
                  const resposta = respostasMap.get(p.id)
                  if (resposta === undefined) return null

                  return (
                    <div key={p.id} className="px-4 sm:px-6 py-4 flex items-start justify-between gap-4">
                      <span className="text-sm text-gray-700 flex-1">{p.pergunta}</span>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        {(p.tipo === 'boolean' || p.tipo === 'boolean_com_especifique') && (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            resposta === true
                              ? 'bg-red-50 text-red-700 border border-red-100'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          }`}>
                            {resposta === true ? 'Sim' : 'Não'}
                          </span>
                        )}
                        {p.tipo === 'boolean_com_especifique' && typeof resposta === 'string' && resposta && (
                          <span className="text-xs text-gray-500 max-w-[200px] text-right">{resposta}</span>
                        )}
                        {(p.tipo === 'text' || p.tipo === 'select') && (
                          <span className="text-sm font-medium text-[#0f2744] max-w-[220px] text-right">{String(resposta)}</span>
                        )}
                        {p.tipo === 'scale' && (
                          <span className="text-sm font-medium text-[#0f2744]">{String(resposta)}</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}

      {latest.notas && (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl px-4 sm:px-6 py-4">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">Notas do Atendimento</p>
          <p className="text-sm text-amber-900">{latest.notas}</p>
        </div>
      )}
    </div>
  )
}
