import type { MedicalVisit, AnamnesisQuestion, QuestionCategory } from '@/shared/types'

interface AnamneseTabProps {
  visits: MedicalVisit[]
  questions: AnamnesisQuestion[]
}

const categoryTitles: Record<QuestionCategory, string> = {
  identificacao: 'Identificação',
  avaliacao_principal: 'Avaliação Principal',
  avaliacao_grid: 'Avaliação Geral',
  geral: 'Observações Gerais',
  tipo_sanguineo: 'Tipo Sanguíneo',
}

const categoryOrder: QuestionCategory[] = [
  'avaliacao_principal',
  'avaliacao_grid',
  'geral',
  'tipo_sanguineo',
  'identificacao',
]

export function AnamneseTab({ visits, questions }: AnamneseTabProps) {
  const anamnesisVisits = visits
    .filter(v => v.tipo === 'anamnese' && v.anamnesisAnswers)
    .sort((a, b) => b.dataAtendimento.localeCompare(a.dataAtendimento))

  const latest = anamnesisVisits[0]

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

  const answersMap = new Map(
    (latest.anamnesisAnswers ?? []).map(r => [r.questionId, r.answer])
  )

  // Group questions by category
  const grouped = new Map<QuestionCategory, AnamnesisQuestion[]>()
  for (const q of questions) {
    if (!grouped.has(q.category)) grouped.set(q.category, [])
    grouped.get(q.category)!.push(q)
  }

  const date = new Date(latest.dataAtendimento + 'T12:00:00')
  const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Anamnese mais recente: <span className="font-medium text-[#0f2744]">{dateStr}</span>
        </p>
        {anamnesisVisits.length > 1 && (
          <p className="text-xs text-gray-400">{anamnesisVisits.length} registros no total</p>
        )}
      </div>

      {categoryOrder.map(cat => {
        const cats = grouped.get(cat)
        if (!cats || cats.length === 0) return null

        const hasAnswers = cats.some(q => answersMap.has(q.id))
        if (!hasAnswers) return null

        return (
          <div key={cat} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-50 bg-gray-50/50">
              <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">
                {categoryTitles[cat]}
              </h3>
            </div>

            {cat === 'avaliacao_grid' ? (
              <div className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cats.map(q => {
                  const answer = answersMap.get(q.id)
                  if (answer === undefined) return null
                  const isYes = answer === true
                  return (
                    <div key={q.id} className="flex items-center justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
                      <span className="text-sm text-gray-700 flex-1">{q.question}</span>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                        isYes
                          ? 'bg-red-50 text-red-700 border border-red-100'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      }`}>
                        {isYes ? 'Sim' : 'Não'}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {cats.map(q => {
                  const answer = answersMap.get(q.id)
                  if (answer === undefined) return null

                  return (
                    <div key={q.id} className="px-4 sm:px-6 py-4 flex items-start justify-between gap-4">
                      <span className="text-sm text-gray-700 flex-1">{q.question}</span>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        {(q.tipo === 'boolean' || q.tipo === 'boolean_com_especifique') && (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            answer === true
                              ? 'bg-red-50 text-red-700 border border-red-100'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          }`}>
                            {answer === true ? 'Sim' : 'Não'}
                          </span>
                        )}
                        {q.tipo === 'boolean_com_especifique' && typeof answer === 'string' && answer && (
                          <span className="text-xs text-gray-500 max-w-[200px] text-right">{answer}</span>
                        )}
                        {(q.tipo === 'text' || q.tipo === 'select') && (
                          <span className="text-sm font-medium text-[#0f2744] max-w-[220px] text-right">{String(answer)}</span>
                        )}
                        {q.tipo === 'scale' && (
                          <span className="text-sm font-medium text-[#0f2744]">{String(answer)}</span>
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

      {latest.notes && (
        <div className="bg-amber-50 border border-amber-100 rounded-2xl px-4 sm:px-6 py-4">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-2">Notas do Atendimento</p>
          <p className="text-sm text-amber-900">{latest.notes}</p>
        </div>
      )}
    </div>
  )
}
