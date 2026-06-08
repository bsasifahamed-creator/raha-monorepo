import { Sora } from 'next/font/google'
import NextTopLoader from 'nextjs-toploader'
import './globals.css'

import ReduxProvider from '@/store/provider'
import ToastProvider from '@/components/toast/ToastProvider'

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin']
})

export const metadata = {
  title: 'Raha Admin',
  description: 'Admin Panel for Raha'
}

export default function RootLayout({ children }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body className={`${sora.variable} antialiased`} suppressHydrationWarning>
        <ReduxProvider>
          <NextTopLoader showSpinner={false} color='#666f8d' />
          {children}
          <ToastProvider />
        </ReduxProvider>
      </body>
    </html>
  )
}
