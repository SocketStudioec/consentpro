import { ArrowUpRight, Check, TrendingUp } from 'lucide-react'
import Reveal from './Reveal'
import { DISTRIBUIDOR, LINKS } from '../data'

export default function Distribuidor() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-indigo-600 px-7 py-12 text-white shadow-float sm:px-12 sm:py-14">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-grant-500/20 blur-2xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white/90">
                  <TrendingUp size={14} /> {DISTRIBUIDOR.eyebrow}
                </span>
                <h2 className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-[2.5rem]">
                  {DISTRIBUIDOR.title}
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{DISTRIBUIDOR.body}</p>
                <a
                  href={LINKS.distribuidor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-8 bg-white text-indigo-700 hover:bg-indigo-50"
                >
                  {DISTRIBUIDOR.cta} <ArrowUpRight size={17} />
                </a>
              </div>

              <ul className="space-y-3">
                {DISTRIBUIDOR.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl bg-white/[0.07] p-4 backdrop-blur-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-grant-500 text-white">
                      <Check size={15} strokeWidth={2.5} />
                    </span>
                    <span className="text-[0.95rem] text-white/90">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
