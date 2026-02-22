/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans:    ['Outfit', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      // V6: all color tokens now match the CSS custom properties exactly
      colors: {
        ink:    '#0F172A',
        muted:  '#475569',
        soft:   '#94A3B8',
        'teal':          '#0D9488',
        'teal-light':    '#CCFBF1',
        'amber':         '#D97706',
        'amber-light':   '#FEF3C7',
        'blue':          '#1D4ED8',
        'blue-light':    '#DBEAFE',
        'violet':        '#7C3AED',
        'violet-light':  '#EDE9FE',
        'rose':          '#E11D48',
        'rose-light':    '#FFE4E6',
        'green':         '#16A34A',
        'green-light':   '#DCFCE7',
      },
      boxShadow: {
        'card':       '0 1px 3px rgba(0,0,0,0.04), 0 6px 24px rgba(0,0,0,0.06)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.09), 0 32px 64px rgba(0,0,0,0.08)',
        'btn':        '0 2px 8px rgba(13,148,136,0.35), 0 8px 24px rgba(13,148,136,0.18)',
      },
      animation: {
        'blob-1': 'blobDrift 12s ease-in-out infinite',
        'blob-2': 'blobDrift 14s ease-in-out infinite 3s',
        'blob-3': 'blobDrift 16s ease-in-out infinite 6s',
      },
      keyframes: {
        blobDrift: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%':     { transform: 'translate(24px,-18px) scale(1.06)' },
          '66%':     { transform: 'translate(-18px,14px) scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
}
