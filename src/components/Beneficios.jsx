import { Check } from 'lucide-react'
import Reveal from './Reveal'
import { BENEFICIOS } from '../data'

export default function Beneficios() {
  return (
    <section className="bg-surface-warm py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Beneficios</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Lo que cambia cuando el consentimiento deja de ser un problema
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {BENEFICIOS.map((b, i) => (
            <Reveal key={b.title} i={i % 2}>
              <div className="card lift flex h-full gap-4 p-7">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-grant-600 text-white">
                  <Check size={18} strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{b.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{b.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
