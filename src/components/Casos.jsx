import { AlertTriangle, Gavel, Quote, ShieldCheck, Check, Clock } from 'lucide-react'
import Reveal from './Reveal'
import { SPDP } from '../data'

export default function Casos() {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal>
            <span className="eyebrow text-amber"><AlertTriangle size={14} /> {SPDP.eyebrow}</span>
          </Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-[2.6rem]">{SPDP.title}</h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-white/65">{SPDP.body}</p>
          </Reveal>
        </div>

        {/* Casos reales */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {SPDP.cases.map((c, i) => (
            <Reveal key={c.org} i={i}>
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <Gavel size={16} className="text-amber" />
                      <h3 className="text-xl font-semibold">{c.org}</h3>
                    </div>
                    <p className="mt-1 text-sm text-white/55">{c.sub}</p>
                  </div>
                  <span className="rounded-full bg-amber-soft/15 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-amber">
                    Sancionada
                  </span>
                </div>
                <p className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl">{c.fine}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/40">Multa SPDP</p>
                <p className="mt-5 text-[0.95rem] leading-relaxed text-white/70">{c.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Banda destacada + cita */}
        <Reveal i={1}>
          <div className="mt-5 grid items-center gap-6 rounded-3xl border border-white/10 bg-white/[0.04] p-7 sm:p-9 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="font-display text-4xl font-semibold text-amber sm:text-5xl">{SPDP.highlight.figure}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{SPDP.highlight.label}</p>
            </div>
            <figure className="border-white/10 lg:border-l lg:pl-8">
              <Quote size={22} className="text-white/25" />
              <blockquote className="mt-2 text-lg font-medium leading-relaxed text-white/85">
                “{SPDP.quote}”
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wider text-white/45">
                — {SPDP.quoteAuthor}
              </figcaption>
            </figure>
          </div>
        </Reveal>

        {/* Información útil: obligaciones vigentes */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-2xl font-semibold sm:text-3xl">{SPDP.obligacionesTitle}</h3>
          </Reveal>
          <Reveal i={1}>
            <p className="mt-3 max-w-2xl text-white/60">{SPDP.obligacionesIntro}</p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SPDP.obligaciones.map((o, i) => (
              <Reveal key={o.t} i={i % 3}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold leading-snug">{o.t}</p>
                    {o.cp && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-grant-600/20 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-wider text-grant-500">
                        <Check size={10} strokeWidth={3} /> ConsentPro
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{o.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Multas exactas + línea de tiempo */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">Cuánto cuesta incumplir</p>
              <ul className="mt-5 space-y-4">
                {SPDP.multas.map((m) => (
                  <li key={m.nivel} className="flex items-baseline gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="font-display text-3xl font-semibold text-white sm:text-4xl">{m.rango}</span>
                    <span className="text-sm text-white/60"><span className="font-semibold text-white/80">{m.nivel}:</span> {m.base}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-white/40">Sanciones del sector privado sobre la facturación anual (Art. 71 LOPDP).</p>
            </div>
          </Reveal>

          <Reveal i={1}>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber">
                <Clock size={14} /> {SPDP.fechasTitle}
              </p>
              <ol className="mt-5 space-y-4">
                {SPDP.fechas.map((f, i) => (
                  <li key={f.fecha} className="flex gap-4">
                    <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${i === SPDP.fechas.length - 1 ? 'bg-grant-500 animate-pulse-grant' : 'bg-white/30'}`} />
                    <div>
                      <p className="text-sm font-semibold text-white">{f.fecha}</p>
                      <p className="text-sm text-white/60">{f.hito}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Vínculo con ConsentPro */}
        <Reveal i={2}>
          <div className="mt-12 flex flex-col gap-4 rounded-3xl bg-grant-600 p-7 text-white sm:flex-row sm:items-center sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <ShieldCheck size={24} />
            </span>
            <p className="text-[1.02rem] font-medium leading-relaxed">{SPDP.tiein}</p>
          </div>
        </Reveal>

        <Reveal i={3}>
          <p className="mt-6 text-xs text-white/40">{SPDP.source}</p>
        </Reveal>
      </div>
    </section>
  )
}
