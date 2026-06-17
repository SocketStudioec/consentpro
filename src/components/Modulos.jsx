import { Link2, BadgeCheck, Users, LogOut, Search, BarChart3, ClipboardCheck } from 'lucide-react'
import Reveal from './Reveal'
import { MODULOS } from '../data'

const ICONS = {
  formularios: Link2,
  certificados: BadgeCheck,
  titulares: Users,
  baja: LogOut,
  consulta: Search,
  estadisticas: BarChart3,
}

export default function Modulos() {
  return (
    <section id="modulos" className="scroll-mt-24 bg-surface-warm py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Módulos</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Todo el ciclo de vida del consentimiento, en un solo lugar
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Desde que el titular acepta hasta que revoca o pide ejercer sus derechos. Cada paso queda
              registrado y listo para demostrarse.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULOS.map((m, i) => {
            const Icon = ICONS[m.key] || ClipboardCheck
            return (
              <Reveal key={m.key} i={i % 3}>
                <article className="card lift group h-full p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white transition-colors group-hover:bg-indigo-600">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="rounded-full bg-surface px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-wider text-ink-muted">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{m.desc}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
