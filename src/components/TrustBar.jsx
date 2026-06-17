import { ShieldCheck } from 'lucide-react'
import { TRUST } from '../data'

export default function TrustBar() {
  const items = [...TRUST, ...TRUST]
  return (
    <section aria-label="Cumplimiento" className="border-y border-surface-line bg-ink py-4">
      <div className="relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-white/70">
              <ShieldCheck size={15} className="text-grant-500" />
              {t}
            </span>
          ))}
        </div>
        <div aria-hidden className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((t, i) => (
            <span key={`b${i}`} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-medium text-white/70">
              <ShieldCheck size={15} className="text-grant-500" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
