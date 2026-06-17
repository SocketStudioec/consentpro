import { Check, QrCode, ShieldCheck, ScanFace } from 'lucide-react'
import Reveal from './Reveal'
import { CERTIFICADO } from '../data'

function CertMock() {
  return (
    <div className="relative mx-auto max-w-sm">
      <div className="card overflow-hidden">
        {/* Encabezado del certificado */}
        <div className="bg-ink px-6 py-5 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-white/50">Certificado de consentimiento</span>
            <ShieldCheck size={18} className="text-grant-500" />
          </div>
          <p className="mt-2 font-display text-lg font-semibold">N.º CNS-2026-04417</p>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <p className="text-[0.66rem] font-bold uppercase tracking-wider text-ink-faint">Titular</p>
            <p className="mt-0.5 font-semibold text-ink">Juana Calderón Mora</p>
            <p className="text-xs text-ink-muted">C.I. 0102••••57</p>
          </div>

          <div className="grid grid-cols-2 gap-3 border-y border-surface-line py-4 text-xs">
            <div>
              <p className="text-ink-faint">Empresa</p>
              <p className="mt-0.5 font-semibold text-ink">Comercial XYZ S.A.</p>
            </div>
            <div>
              <p className="text-ink-faint">Fecha y hora</p>
              <p className="mt-0.5 font-semibold text-ink">12 jun 2026 · 09:41</p>
            </div>
            <div>
              <p className="text-ink-faint">Finalidad</p>
              <p className="mt-0.5 font-semibold text-ink">Marketing</p>
            </div>
            <div>
              <p className="text-ink-faint">Verificación</p>
              <p className="mt-0.5 inline-flex items-center gap-1 font-semibold text-ink"><ScanFace size={12} className="text-grant-600" /> Biometría</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-surface-line bg-white text-ink">
              <QrCode size={44} />
            </span>
            <div>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-grant-700"><Check size={15} /> Documento auténtico</p>
              <p className="mt-0.5 text-xs text-ink-muted">Verificable de forma independiente con el código QR.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Certificado() {
  return (
    <section id="certificados" className="scroll-mt-24 bg-surface-warm py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal>
          <CertMock />
        </Reveal>

        <div>
          <Reveal><span className="eyebrow">{CERTIFICADO.eyebrow}</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              {CERTIFICADO.title}
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{CERTIFICADO.body}</p>
          </Reveal>

          <Reveal i={3}>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {CERTIFICADO.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[0.95rem] text-ink-soft">
                  <Check size={17} strokeWidth={2.5} className="mt-0.5 shrink-0 text-grant-600" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
