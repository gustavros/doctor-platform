import type { Atendimento } from '@/shared/types'

interface HistoricoTabProps {
  atendimentos: Atendimento[]
}

const tipoLabels: Record<Atendimento['tipo'], string> = {
  anamnese: 'Anamnese',
  procedimento: 'Procedimento',
}

const statusConfig: Record<Atendimento['status'], { label: string; className: string }> = {
  em_andamento: { label: 'Em Andamento', className: 'bg-amber-50 text-amber-700 border border-amber-100' },
  concluido: { label: 'Concluído', className: 'bg-emerald-50 text-emerald-700 border border-emerald-100' },
}

export function HistoricoTab({ atendimentos }: HistoricoTabProps) {
  const sorted = [...atendimentos].sort((a, b) =>
    b.dataAtendimento.localeCompare(a.dataAtendimento)
  )

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-[#0f2744] font-medium">Nenhum atendimento registrado</p>
        <p className="text-sm text-gray-500 mt-1">O histórico aparecerá aqui após o primeiro atendimento.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {sorted.map(atd => {
        const date = new Date(atd.dataAtendimento + 'T12:00:00')
        const dateStr = date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
        const status = statusConfig[atd.status]

        return (
          <div
            key={atd.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 sm:px-6 py-4 flex items-start gap-4"
          >
            {/* Date column */}
            <div className="shrink-0 w-14 flex flex-col items-center bg-[#0f2744]/5 rounded-xl py-2 px-1 text-center">
              <span className="text-xs text-gray-500 leading-tight">
                {date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}
              </span>
              <span className="text-xl font-bold text-[#0f2744] leading-tight">
                {date.getDate().toString().padStart(2, '0')}
              </span>
              <span className="text-xs text-gray-400 leading-tight">{date.getFullYear()}</span>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-sm font-semibold text-[#0f2744]">
                  {atd.tipo === 'procedimento' && atd.procedimento
                    ? atd.procedimento.nome
                    : tipoLabels[atd.tipo]}
                </span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${status.className}`}>
                  {status.label}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                  {tipoLabels[atd.tipo]}
                </span>
              </div>

              {atd.notas && (
                <p className="text-sm text-gray-600 line-clamp-2">{atd.notas}</p>
              )}

              {atd.tipo === 'procedimento' && atd.procedimento?.descricao && (
                <p className="text-sm text-gray-500 line-clamp-2 mt-0.5">{atd.procedimento.descricao}</p>
              )}

              {atd.feedback && (
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-3.5 h-3.5 ${i < atd.feedback!.nota ? 'text-amber-400' : 'text-gray-200'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  {atd.feedback.comentario && (
                    <span className="text-xs text-gray-400 ml-1">"{atd.feedback.comentario}"</span>
                  )}
                </div>
              )}
            </div>

            <div className="shrink-0 text-xs text-gray-400 whitespace-nowrap">{dateStr}</div>
          </div>
        )
      })}
    </div>
  )
}
