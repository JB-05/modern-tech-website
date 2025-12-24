import localFont from 'next/font/local'

// General Sans font setup (self-hosted)
// Place General Sans font files in /public/fonts/ directory:
// - GeneralSans-Regular.woff2
// - GeneralSans-Medium.woff2
// - GeneralSans-Semibold.woff2

// General Sans font setup (self-hosted)
// Place General Sans font files in /public/fonts/ directory:
// - GeneralSans-Regular.woff2
// - GeneralSans-Medium.woff2
// - GeneralSans-Semibold.woff2
// Then uncomment and use this export

export const generalSans = localFont({
  src: [
    {
      path: '../../public/fonts/GeneralSans-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/GeneralSans-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/GeneralSans-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-general-sans',
  display: 'swap',
  fallback: ['Inter', 'system-ui', 'sans-serif'],
})

