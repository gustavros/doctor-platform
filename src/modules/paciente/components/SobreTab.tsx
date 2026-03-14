import type { Paciente } from '@/shared/types'

interface SobreTabProps {
  paciente: Paciente
}

function calcularIdade(dataNascimento: string): number {
  const hoje = new Date()
  const nasc = new Date(dataNascimento + 'T12:00:00')
  let idade = hoje.getFullYear() - nasc.getFullYear()
  const m = hoje.getMonth() - nasc.getMonth()
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) idade--
  return idade
}

interface InfoRowProps {
  label: string
  value: string
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="flex justify-between items-start py-3 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-500 shrink-0 w-40">{label}</span>
      <span className="text-sm font-medium text-[#0f2744] text-right">{value}</span>
    </div>
  )
}

export function SobreTab({ paciente }: SobreTabProps) {
  const idade = calcularIdade(paciente.dataNascimento)
  const dataNasc = new Date(paciente.dataNascimento + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="space-y-6">
      {/* Personal data */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
          <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">Dados Pessoais</h3>
        </div>
        <div className="px-4 sm:px-6">
          <InfoRow label="CPF" value={paciente.cpf} />
          <InfoRow label="Data de Nascimento" value={dataNasc} />
          <InfoRow label="Idade" value={`${idade} anos`} />
          <InfoRow label="Telefone" value={paciente.telefone} />
          <InfoRow label="E-mail" value={paciente.email} />
          <InfoRow label="Plano de Saúde" value={paciente.plano} />
          <InfoRow label="Tipo Sanguíneo" value={paciente.bloodType} />
        </div>
      </div>

      {/* Sobre */}
      {paciente.sobre && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">Sobre</h3>
          </div>
          <div className="px-4 sm:px-6 py-4">
            <p className="text-sm text-gray-700 leading-relaxed">{paciente.sobre}</p>
          </div>
        </div>
      )}

      {/* Alergias */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
          <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">Alergias</h3>
        </div>
        <div className="px-6 py-4">
          {paciente.alergias.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhuma alergia registrada.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {paciente.alergias.map(alergia => (
                <span
                  key={alergia}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-50 text-red-700 border border-red-100"
                >
                  {alergia}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
