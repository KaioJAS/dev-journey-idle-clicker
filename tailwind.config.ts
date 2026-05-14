import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      colors: {
        base:    '#0c0e14',
        surface: '#0f1117',
        border:  '#1a1f2e',
        subtle:  '#2d3748',
        muted:   '#718096',
        cyan:    '#00d4ff',
        neon:    '#39ff14',
        amber:   '#ff9533',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
} satisfies Config
