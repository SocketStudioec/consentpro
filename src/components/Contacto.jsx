import { useState } from 'react'
import { Send, Mail, MessageCircle, ShieldCheck, Check } from 'lucide-react'
import Reveal from './Reveal'
import { LINKS } from '../data'

export default function Contacto() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ nombre: '', empresa: '', email: '', mensaje: '' })

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(
      `Nombre: ${form.nombre}\nEmpresa: ${form.empresa}\nCorreo: ${form.email}\n\n${form.mensaje}`
    )
    window.location.href = `mailto:contacto@begroupec.com?subject=${encodeURIComponent(
      'Demo de ConsentPro'
    )}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contacto" className="scroll-mt-24 bg-ink py-20 text-white sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Reveal><span className="eyebrow text-indigo-300">Contacto</span></Reveal>
          <Reveal i={1}>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-[2.7rem]">
              Pon tus consentimientos en orden, hoy
            </h2>
          </Reveal>
          <Reveal i={2}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/65">
              Agenda una demo de 20 minutos. Te mostramos cómo ConsentPro registra, audita y demuestra
              cada consentimiento conforme a la LOPDP.
            </p>
          </Reveal>

          <Reveal i={3}>
            <div className="mt-8 space-y-3">
              <a
                href={LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-grant-600 text-white"><MessageCircle size={18} /></span>
                <div>
                  <p className="text-sm font-semibold">WhatsApp</p>
                  <p className="text-sm text-white/60">Respuesta en horario laboral</p>
                </div>
              </a>
              <a
                href={LINKS.email}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.08]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white"><Mail size={18} /></span>
                <div>
                  <p className="text-sm font-semibold">contacto@begroupec.com</p>
                  <p className="text-sm text-white/60">Escríbenos cuando quieras</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal i={4}>
            <p className="mt-6 flex items-center gap-2 text-xs text-white/45">
              <ShieldCheck size={14} className="text-grant-500" />
              Tus datos se tratan conforme a la LOPDP. No compartimos tu información.
            </p>
          </Reveal>
        </div>

        {/* Formulario */}
        <Reveal i={1}>
          <div className="rounded-3xl border border-white/10 bg-white p-6 text-ink shadow-float sm:p-8">
            {sent ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-grant-50 text-grant-600">
                  <Check size={28} strokeWidth={2.5} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink">¡Casi listo!</h3>
                <p className="mt-2 max-w-xs text-sm text-ink-muted">
                  Abrimos tu correo con el mensaje preparado. Envíalo y te contactaremos muy pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nombre" name="nombre" value={form.nombre} onChange={onChange} required />
                  <Field label="Empresa" name="empresa" value={form.empresa} onChange={onChange} />
                </div>
                <Field label="Correo electrónico" name="email" type="email" value={form.email} onChange={onChange} required />
                <div>
                  <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-ink-soft">
                    ¿Cómo gestionas hoy tus consentimientos?
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={onChange}
                    className="w-full resize-none rounded-xl border border-surface-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-indigo-600 focus:bg-white"
                    placeholder="Cuéntanos brevemente tu caso…"
                  />
                </div>
                <button type="submit" className="btn-accent w-full">
                  Solicitar demo <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', value, onChange, required }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink-soft">
        {label} {required && <span className="text-indigo-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-surface-line bg-surface px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-indigo-600 focus:bg-white"
      />
    </div>
  )
}
