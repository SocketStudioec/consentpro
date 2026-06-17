import { Quote } from 'lucide-react'
import Reveal from './Reveal'
import { TESTIMONIOS } from '../data'

export default function Testimonios() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">Confianza</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Equipos de cumplimiento que ya duermen tranquilos
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <Reveal key={t.name} i={i}>
              <figure className="card lift flex h-full flex-col p-7">
                <Quote size={26} className="text-indigo-200" />
                <blockquote className="mt-4 flex-1 text-[1.02rem] leading-relaxed text-ink-soft">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-surface-line pt-5">
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-sm text-ink-muted">{t.role}</p>
                  <p className="text-xs text-ink-faint">{t.org}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
