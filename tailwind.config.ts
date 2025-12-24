import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#F4F4F2',
          light: '#F7F7F5',
          elevated: '#FAFAF8',
        },
        text: {
          primary: '#1A1A1D',
          secondary: '#222226',
          muted: '#5A5A60',
        },
        accent: {
          violet: '#6B5B95',
          magenta: '#8B4A6B',
          amber: '#C9A961',
        },
      },
      fontFamily: {
        sans: ['var(--font-general-sans)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config

