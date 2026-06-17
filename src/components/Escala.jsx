import { Building2, Briefcase, ShieldCheck, UserRound } from 'lucide-react'
import Reveal from './Reveal'
import { ESCALA } from '../data'

const ICONS = [Building2, Briefcase, ShieldCheck, UserRound]

export default function Escala() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow">{ESCALA.eyebrow}</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              {ESCALA.title}
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{ESCALA.body}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ESCALA.roles.map((r, i) => {
            const Icon = ICONS[i] || Building2
            return (
              <Reveal key={r.name} i={i}>
                <div className="card lift h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{r.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.desc}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
