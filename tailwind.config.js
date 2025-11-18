import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        viper: {
          green: '#38b000',
          yellow: '#fbbf24',
          charcoal: '#050505',
        },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'viper-glow': '0 20px 40px rgba(56, 176, 0, 0.35)',
      },
    },
  },
  plugins: [],
}

export default config
