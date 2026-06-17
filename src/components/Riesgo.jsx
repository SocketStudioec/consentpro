import { AlertTriangle, X } from 'lucide-react'
import Reveal from './Reveal'
import { RISK } from '../data'

export default function Riesgo() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow"><AlertTriangle size={14} /> {RISK.eyebrow}</span>
          </Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              {RISK.title}
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{RISK.body}</p>
          </Reveal>

          <Reveal i={3}>
            <ul className="mt-7 space-y-3">
              {RISK.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-soft/50 text-amber">
                    <X size={13} strokeWidth={3} />
                  </span>
                  <span className="text-[0.95rem]">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {RISK.stats.map((s, i) => (
            <Reveal key={s.value} i={i}>
              <div className="card lift h-full p-6">
                <p className="font-display text-4xl font-semibold text-ink sm:text-5xl">{s.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
