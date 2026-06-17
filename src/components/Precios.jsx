import { Check, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { PLANES } from '../data'

export default function Precios() {
  return (
    <section id="planes" className="scroll-mt-24 bg-surface-warm py-20 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal><span className="eyebrow justify-center">Planes</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              Un plan para cada tamaño de organización
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Sin pagos anticipados. Empieza por donde estás y escala cuando lo necesites.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANES.map((p, i) => (
            <Reveal key={p.name} i={i}>
              <div
                className={`relative flex h-full flex-col rounded-3xl border p-7 ${
                  p.featured
                    ? 'border-indigo-600 bg-ink text-white shadow-float'
                    : 'border-surface-line bg-white text-ink shadow-soft'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-indigo-600 px-3 py-1 text-[0.66rem] font-bold uppercase tracking-wider text-white">
                    Recomendado
                  </span>
                )}
                <h3 className={`font-display text-2xl font-semibold ${p.featured ? 'text-white' : 'text-ink'}`}>
                  {p.name}
                </h3>
                <p className={`mt-1 text-sm font-semibold ${p.featured ? 'text-indigo-300' : 'text-indigo-700'}`}>
                  {p.price}
                </p>
                <p className={`mt-3 text-sm leading-relaxed ${p.featured ? 'text-white/65' : 'text-ink-muted'}`}>
                  {p.desc}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={17}
                        strokeWidth={2.5}
                        className={`mt-0.5 shrink-0 ${p.featured ? 'text-grant-500' : 'text-grant-600'}`}
                      />
                      <span className={p.featured ? 'text-white/85' : 'text-ink-soft'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`mt-7 ${
                    p.featured ? 'btn bg-white text-ink hover:bg-indigo-50' : 'btn-primary'
                  } w-full`}
                >
                  {p.cta} <ArrowUpRight size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
