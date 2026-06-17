import { Scale, ShieldCheck, UserCheck } from 'lucide-react'
import Reveal from './Reveal'
import { CUMPLIMIENTO, DERECHOS } from '../data'

const PILLAR_ICONS = [ShieldCheck, Scale, UserCheck]

export default function Cumplimiento() {
  return (
    <section id="cumplimiento" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <Reveal><span className="eyebrow"><Scale size={14} /> {CUMPLIMIENTO.eyebrow}</span></Reveal>
            <Reveal i={1}>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
                {CUMPLIMIENTO.title}
              </h2>
            </Reveal>
            <Reveal i={2}>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">{CUMPLIMIENTO.body}</p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {CUMPLIMIENTO.pillars.map((p, i) => {
                const Icon = PILLAR_ICONS[i] || ShieldCheck
                return (
                  <Reveal key={p.title} i={i}>
                    <div className="flex gap-4 rounded-2xl border border-surface-line bg-white p-5 shadow-soft">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-grant-50 text-grant-700">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="font-semibold text-ink">{p.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{p.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>

          {/* Derechos del titular */}
          <Reveal i={1}>
            <div className="card h-full overflow-hidden">
              <div className="border-b border-surface-line bg-ink px-6 py-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">Derechos del titular</p>
                <p className="mt-1.5 font-display text-xl font-semibold">ConsentPro los gestiona dentro del plazo legal</p>
              </div>
              <ul className="divide-y divide-surface-line">
                {DERECHOS.map((d) => (
                  <li key={d.code} className="flex items-start gap-4 px-6 py-4">
                    <span className="mt-0.5 flex h-7 min-w-7 items-center justify-center rounded-full bg-indigo-600 px-2 text-[0.64rem] font-bold uppercase tracking-wide text-white">
                      {d.code}
                    </span>
                    <p className="text-sm leading-relaxed text-ink-soft">{d.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
