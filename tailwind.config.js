/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Azul royal Begroup — color primario real (#042396)
        indigo: {
          DEFAULT: '#042396',
          50:  '#ECEEF8',
          100: '#CFD5EE',
          200: '#A3AFDD',
          300: '#6F80C7',
          400: '#3D54AE',
          500: '#14318F',
          600: '#042396',
          700: '#031D7A',
          800: '#03175E',
          900: '#021045',
          950: '#010A2B',
        },
        // Tinta / superficies oscuras — navy casi negro
        ink: {
          DEFAULT: '#0E1424',
          soft: '#2A3147',
          muted: '#5B617A',
          faint: '#8A90A6',
        },
        // Verde "verificado / consentimiento otorgado" — success real (#10b981)
        grant: {
          DEFAULT: '#10B981',
          50:  '#E7F8F1',
          100: '#C6F0E0',
          500: '#10B981',
          600: '#0E9E6E',
          700: '#0B7D57',
        },
        // Cian Begroup — guiño de marca, uso puntual
        cyan: {
          DEFAULT: '#16C0E6',
          soft: '#5BD6F0',
        },
        // Ámbar — alertas / riesgo de incumplimiento
        amber: {
          DEFAULT: '#E8A33D',
          soft: '#F6D9A6',
        },
        surface: {
          DEFAULT: '#FAFAF7',
          warm: '#F4F3EE',
          card: '#FFFFFF',
          line: '#E7E5DF',
          dark: '#10141F',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        '8xl': '88rem',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,20,31,0.04), 0 8px 24px -12px rgba(16,20,31,0.12)',
        card: '0 1px 3px rgba(16,20,31,0.06), 0 20px 48px -24px rgba(16,20,31,0.18)',
        float: '0 28px 70px -28px rgba(16,20,31,0.32)',
        ring: '0 0 0 1px rgba(4,35,150,0.18), 0 18px 50px -24px rgba(4,35,150,0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-grant': {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        marquee: 'marquee 32s linear infinite',
        'pulse-grant': 'pulse-grant 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
