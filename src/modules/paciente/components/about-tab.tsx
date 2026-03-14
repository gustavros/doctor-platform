import type { Patient } from '@/shared/types'

interface AboutTabProps {
  patient: Patient
}

function calculateAge(birthDate: string): number {
  const today = new Date()
  const birth = new Date(birthDate + 'T12:00:00')
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--
  return age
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

export function AboutTab({ patient }: AboutTabProps) {
  const age = calculateAge(patient.birthDate)
  const birthDateStr = new Date(patient.birthDate + 'T12:00:00').toLocaleDateString('pt-BR', {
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
          <InfoRow label="CPF" value={patient.cpf} />
          <InfoRow label="Data de Nascimento" value={birthDateStr} />
          <InfoRow label="Idade" value={`${age} anos`} />
          <InfoRow label="Telefone" value={patient.phone} />
          <InfoRow label="E-mail" value={patient.email} />
          <InfoRow label="Plano de Saúde" value={patient.healthPlan} />
          <InfoRow label="Tipo Sanguíneo" value={patient.bloodType} />
        </div>
      </div>

      {/* About */}
      {patient.about && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-50 bg-gray-50/50">
            <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">Sobre</h3>
          </div>
          <div className="px-4 sm:px-6 py-4">
            <p className="text-sm text-gray-700 leading-relaxed">{patient.about}</p>
          </div>
        </div>
      )}

      {/* Allergies */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50 bg-gray-50/50">
          <h3 className="text-sm font-semibold text-[#0f2744] uppercase tracking-wide">Alergias</h3>
        </div>
        <div className="px-6 py-4">
          {patient.allergies.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhuma alergia registrada.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {patient.allergies.map(allergy => (
                <span
                  key={allergy}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-50 text-red-700 border border-red-100"
                >
                  {allergy}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
