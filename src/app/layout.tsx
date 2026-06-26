import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import { PropsWithChildren, ReactElement } from 'react'

import '@/app/globals.css'
import { AppProvider } from '@/providers/app-provider/app-provider'

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

export const metadata: Metadata = {
  title: 'Home Assistant',
  description: 'Next.js Home Assistant Dashboard',
}

export default function RootLayout({
  children,
}: PropsWithChildren): ReactElement {
  return (
    <html lang="en" suppressHydrationWarning className={montserrat.variable}>
      <body className="font-sans">
        <AppProvider>
          <div className="flex h-screen bg-[#111318] overflow-hidden text-gray-200">
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  )
}
