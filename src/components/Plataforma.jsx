import { Search, Filter, Download, Users, RotateCcw, FileText } from 'lucide-react'
import Reveal from './Reveal'

const ROWS = [
  { name: 'Juana Calderón Mora', id: '0102••••57', fin: 'Marketing', status: 'Otorgado', tone: 'grant' },
  { name: 'Carlos Mendieta Ríos', id: '1715••••03', fin: 'Cobranza', status: 'Otorgado', tone: 'grant' },
  { name: 'Lucía Bravo Andrade', id: '0926••••88', fin: 'Newsletter', status: 'Revocado', tone: 'amber' },
  { name: 'Diego Salazar León', id: '1803••••41', fin: 'Análisis', status: 'Otorgado', tone: 'grant' },
  { name: 'Mónica Pazmiño V.', id: '0703••••29', fin: 'Marketing', status: 'Pendiente', tone: 'ink' },
]

const toneMap = {
  grant: 'bg-grant-50 text-grant-700',
  amber: 'bg-amber-soft/40 text-amber',
  ink: 'bg-surface-warm text-ink-muted',
}

export default function Plataforma() {
  return (
    <section id="plataforma" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Mock de panel */}
        <Reveal>
          <div className="card overflow-hidden shadow-card">
            <div className="flex items-center justify-between border-b border-surface-line bg-surface-warm px-5 py-3.5">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-indigo-600" />
                <span className="text-sm font-semibold text-ink">Titulares</span>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-ink-muted">2.847</span>
              </div>
              <div className="flex gap-1.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-line bg-white text-ink-muted"><Search size={15} /></span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-line bg-white text-ink-muted"><Filter size={15} /></span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-surface-line bg-white text-ink-muted"><Download size={15} /></span>
              </div>
            </div>

            <div className="divide-y divide-surface-line">
              {ROWS.map((r) => (
                <div key={r.name} className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-surface">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink/5 text-xs font-bold text-ink">
                    {r.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{r.name}</p>
                    <p className="truncate text-xs text-ink-muted">C.I. {r.id} · {r.fin}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide ${toneMap[r.tone]}`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-surface-line bg-surface-warm px-5 py-3 text-xs text-ink-muted">
              <span>Mostrando 5 de 2.847</span>
              <span className="flex items-center gap-1.5 font-semibold text-indigo-700"><FileText size={13} /> Exportar evidencia</span>
            </div>
          </div>
        </Reveal>

        {/* Texto */}
        <div>
          <Reveal><span className="eyebrow">La plataforma</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Una vista clara de cada persona y cada consentimiento
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Busca por cédula, correo o nombre y encuentra al instante el estado de cada titular.
              Filtra por finalidad, estado o fecha, y exporta la evidencia que necesites sin salir de la plataforma.
            </p>
          </Reveal>

          <Reveal i={3}>
            <ul className="mt-7 space-y-4">
              {[
                { icon: Search, t: 'Búsqueda instantánea', d: 'Encuentra a cualquier titular por cédula, correo o nombre.' },
                { icon: RotateCcw, t: 'Estado en tiempo real', d: 'Otorgado, revocado o pendiente — siempre actualizado.' },
                { icon: Download, t: 'Evidencia exportable', d: 'Certificados y reportes en PDF listos para auditoría.' },
              ].map((f) => (
                <li key={f.t} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <f.icon size={18} />
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{f.t}</p>
                    <p className="text-sm text-ink-muted">{f.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
