import Reveal from './Reveal'
import { PASOS } from '../data'

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-ink py-20 text-white sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow text-indigo-300">Cómo funciona</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-[2.6rem]">
              De la configuración a la evidencia, en cuatro pasos
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-white/65">
              Un flujo claro para tu equipo de cumplimiento, sin hojas de cálculo ni correos sueltos.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((p, i) => (
            <Reveal key={p.n} i={i}>
              <div className="group h-full bg-ink p-7 transition-colors hover:bg-white/[0.04]">
                <span className="font-display text-5xl font-semibold text-white/15 transition-colors group-hover:text-indigo-400">
                  {p.n}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
