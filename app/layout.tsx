import { Open_Sans, Outfit } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--outfit-font' })
const openSans = Open_Sans({ subsets: ['latin'], variable: '--open-sans-font' })

const sfPro = localFont({
  src: [
    {
      path: '../public/fonts/SFProDisplay-Light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/SFProDisplay-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/SFProDisplay-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/SFProDisplay-Semibold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--sfpro-font',
  display: 'swap',
})

export const metadata = {
  title: 'Campaign Plan Intake — Prototype',
  description: 'Throwaway prototype for the post-onboarding intake demo.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sfPro.variable} ${openSans.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
