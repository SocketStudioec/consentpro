import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight, LogIn } from 'lucide-react'
import Logo from './Logo'
import { NAV, LINKS } from '../data'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-surface-line bg-surface/85 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a href="#top" aria-label="ConsentPro — inicio">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-white hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a href={LINKS.login} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <LogIn size={16} /> Iniciar sesión
          </a>
          <a href="#contacto" className="btn-accent">
            Solicitar demo <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-line bg-white text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile */}
      {open && (
        <div className="lg:hidden">
          <div className="container-x border-t border-surface-line bg-surface pb-8 pt-4">
            <nav className="flex flex-col" aria-label="Móvil">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-surface-line py-3.5 text-base font-medium text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <a href={LINKS.login} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
                <LogIn size={16} /> Iniciar sesión
              </a>
              <a href="#contacto" onClick={() => setOpen(false)} className="btn-accent w-full">
                Solicitar demo <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
