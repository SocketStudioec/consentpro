export default function Logo({ className = '', dark = false }) {
  const ink = dark ? '#FFFFFF' : '#10141F'
  const sub = dark ? 'rgba(255,255,255,0.55)' : '#5B617A'
  const accent = dark ? '#8AA0E8' : '#042396'
  const shieldStroke = dark ? '#8AA0E8' : '#042396'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={dark ? 'rgba(255,255,255,0.08)' : '#10141F'} />
        <path
          d="M16 5l8 3v6.2c0 5.2-3.4 9.1-8 10.8-4.6-1.7-8-5.6-8-10.8V8l8-3z"
          fill="none"
          stroke={shieldStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12 16.2l2.8 2.8L21 12.6"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.18rem] font-600 tracking-tight" style={{ color: ink, fontWeight: 600 }}>
          Consent<span style={{ color: accent }}>Pro</span>
        </span>
        <span className="mt-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em]" style={{ color: sub }}>
          by Begroup
        </span>
      </span>
    </span>
  )
}
