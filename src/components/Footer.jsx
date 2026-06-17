import { ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { NAV, LINKS } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-white/70">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Plataforma de administración de consentimientos de datos personales, conforme a la LOPDP
              del Ecuador. Un producto de Begroup.
            </p>
            <a
              href={LINKS.login}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-indigo-300"
            >
              Ingresar a la plataforma <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Navegación</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-white">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Begroup</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href={LINKS.begroup} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">begroupec.com</a></li>
              <li><a href={LINKS.email} className="transition-colors hover:text-white">contacto@begroupec.com</a></li>
              <li><a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Begroup S.A.S. — ConsentPro. Todos los derechos reservados.</p>
          <p className="flex items-center gap-4">
            <span>Conforme a la LOPDP del Ecuador</span>
            <span className="hidden sm:inline">·</span>
            <span>Hecho en Ecuador</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
