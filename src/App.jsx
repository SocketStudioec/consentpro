import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import Riesgo from './components/Riesgo'
import Casos from './components/Casos'
import Verificacion from './components/Verificacion'
import Modulos from './components/Modulos'
import Plataforma from './components/Plataforma'
import Certificado from './components/Certificado'
import ComoFunciona from './components/ComoFunciona'
import Escala from './components/Escala'
import Cumplimiento from './components/Cumplimiento'
import Beneficios from './components/Beneficios'
import Testimonios from './components/Testimonios'
import Distribuidor from './components/Distribuidor'
import Precios from './components/Precios'
import FAQ from './components/FAQ'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import { MessageCircle } from 'lucide-react'
import { LINKS } from './data'

export default function App() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Saltar al contenido
      </a>

      <Header />

      <main>
        <Hero />
        <TrustBar />
        <Riesgo />
        <Casos />
        <Verificacion />
        <Modulos />
        <Plataforma />
        <Certificado />
        <ComoFunciona />
        <Escala />
        <Cumplimiento />
        <Beneficios />
        <Testimonios />
        <Distribuidor />
        <Precios />
        <FAQ />
        <Contacto />
      </main>

      <Footer />

      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-grant-600 text-white shadow-float transition-transform hover:scale-105"
      >
        <MessageCircle size={26} />
      </a>
    </>
  )
}
