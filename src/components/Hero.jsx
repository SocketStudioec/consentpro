import { motion } from 'framer-motion'
import { ArrowUpRight, ShieldCheck, ScanFace, Check, QrCode, FileText } from 'lucide-react'
import { LINKS, HERO } from '../data'

function ConsentMock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 6 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="relative"
      style={{ perspective: 1200 }}
    >
      {/* Tarjeta principal — certificado de consentimiento */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-surface-line bg-surface-warm px-5 py-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-soft">
            <FileText size={15} className="text-indigo-600" />
            Certificado · CNS-2026-04417
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-grant-50 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-grant-700">
            <span className="h-1.5 w-1.5 rounded-full bg-grant-600 animate-pulse-grant" /> Otorgado
          </span>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">JC</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink">Juana Calderón Mora</p>
              <p className="truncate text-xs text-ink-muted">C.I. 0102••••57 · juana.c@correo.ec</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-wide text-indigo-700">
              <ScanFace size={12} /> Identidad verificada
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-surface-line bg-surface px-3 py-2.5">
              <dt className="text-ink-faint">Finalidad</dt>
              <dd className="mt-0.5 font-semibold text-ink">Marketing y comunicaciones</dd>
            </div>
            <div className="rounded-xl border border-surface-line bg-surface px-3 py-2.5">
              <dt className="text-ink-faint">Base legal</dt>
              <dd className="mt-0.5 font-semibold text-ink">Consentimiento (Art. 7)</dd>
            </div>
            <div className="rounded-xl border border-surface-line bg-surface px-3 py-2.5">
              <dt className="text-ink-faint">Verificación</dt>
              <dd className="mt-0.5 font-semibold text-ink">Biometría facial</dd>
            </div>
            <div className="rounded-xl border border-surface-line bg-surface px-3 py-2.5">
              <dt className="text-ink-faint">Sello de tiempo</dt>
              <dd className="mt-0.5 font-semibold text-ink">12 jun 2026, 09:41</dd>
            </div>
          </dl>

          {/* QR + verificación */}
          <div className="flex items-center gap-3 rounded-xl border border-surface-line bg-white p-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-ink text-white">
              <QrCode size={26} />
            </span>
            <div className="flex-1">
              <p className="text-[0.7rem] font-bold uppercase tracking-wider text-ink-faint">QR de verificación</p>
              <p className="text-xs text-ink-soft">Escanéalo para validar la autenticidad</p>
            </div>
            <Check size={18} className="text-grant-600" />
          </div>
        </div>
      </div>

      {/* Tarjeta flotante — verificación */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="absolute -left-5 -bottom-6 hidden w-52 rounded-2xl border border-surface-line bg-white p-3.5 shadow-float sm:block"
      >
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-grant-50 text-grant-600"><ScanFace size={17} /></span>
          <p className="text-[0.66rem] font-bold uppercase tracking-wider text-ink-faint">Prueba de vida</p>
        </div>
        <p className="mt-2 font-display text-2xl font-semibold text-ink">98,7%<span className="text-sm font-sans font-medium text-ink-muted"> confianza</span></p>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-line">
          <div className="h-full w-[92%] rounded-full bg-grant-600" />
        </div>
        <p className="mt-1.5 text-[0.66rem] text-ink-muted">Identidad confirmada con DIDIT</p>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pointer-events-none absolute inset-0 grain opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full bg-indigo-100/60 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="min-w-0">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-surface-line bg-white px-3.5 py-1.5 text-xs font-medium text-ink-soft shadow-soft"
          >
            <ShieldCheck size={14} className="text-grant-600" />
            {HERO.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-balance text-[2.6rem] font-semibold leading-[1.04] text-ink sm:text-6xl"
          >
            {HERO.title} <span className="text-indigo-600">{HERO.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            {HERO.body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#contacto" className="btn-accent">
              {HERO.ctaPrimary} <ArrowUpRight size={17} />
            </a>
            <a href={LINKS.login} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {HERO.ctaSecondary}
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-surface-line pt-6"
          >
            {HERO.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-semibold text-ink">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="min-w-0 lg:pl-6">
          <ConsentMock />
        </div>
      </div>
    </section>
  )
}
