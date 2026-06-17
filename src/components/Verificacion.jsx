import { ScanFace, MessageSquare, Mail, CreditCard } from 'lucide-react'
import Reveal from './Reveal'
import { VERIFICACION } from '../data'

const ICONS = {
  biometria: ScanFace,
  sms: MessageSquare,
  email: Mail,
  cedula: CreditCard,
}

export default function Verificacion() {
  return (
    <section id="verificacion" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <Reveal><span className="eyebrow"><ScanFace size={14} /> {VERIFICACION.eyebrow}</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              {VERIFICACION.title}
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{VERIFICACION.body}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFICACION.methods.map((m, i) => {
            const Icon = ICONS[m.key] || ScanFace
            const featured = m.key === 'biometria'
            return (
              <Reveal key={m.key} i={i}>
                <article
                  className={`flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    featured
                      ? 'border-indigo-600 bg-ink text-white shadow-float'
                      : 'border-surface-line bg-surface-card text-ink shadow-soft hover:shadow-card'
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      featured ? 'bg-white/10 text-white' : 'bg-indigo-50 text-indigo-600'
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span
                    className={`mt-5 inline-flex w-fit rounded-full px-2.5 py-1 text-[0.64rem] font-bold uppercase tracking-wider ${
                      featured ? 'bg-grant-600 text-white' : 'bg-surface-warm text-ink-muted'
                    }`}
                  >
                    {m.badge}
                  </span>
                  <h3 className={`mt-3 text-lg font-semibold ${featured ? 'text-white' : 'text-ink'}`}>{m.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${featured ? 'text-white/65' : 'text-ink-soft'}`}>
                    {m.desc}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
