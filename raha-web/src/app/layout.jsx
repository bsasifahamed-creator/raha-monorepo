import { cookies } from 'next/headers'

import auth from '@/api/auth'
import ReduxProvider from '@/store/provider'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/sonner'
import { USER_ROLE } from '@/constants/app-constants'
import AppInitializer from '@/components/core/app/AppInitializer'
import { accessTokenKey, userRoleKey } from '@/constants/api-constants'
import { makeServerSideProfileGETCall } from '@/helpers/api/api-call-handlers-server'
import './globals.css'

export const metadata = {
  title: 'Raha',
  description:
    'Unlock exclusive discounts and privileges across health, wellness, dining, beauty, and lifestyle — all in one powerful card.',
  icons: {
    icon: '/favicon-rounded.png',
    shortcut: '/favicon-rounded.png',
    apple: '/favicon-rounded.png'
  }
}

export default async function RootLayout({ children }) {
  const cookieStore = await cookies()
  const hasToken = cookieStore.has(accessTokenKey)
  const userRole = cookieStore.get(userRoleKey)

  let userData
  if (hasToken) {
    const { responseData } = await makeServerSideProfileGETCall({
      urlPath: auth.checkAuth,
      urlPrefix: USER_ROLE[userRole]
    })
    userData = responseData?.id ? responseData : undefined
  }

  return (
    <html lang='en' data-scroll-behavior='smooth'>
      <body className='bg-black'>
        <ReduxProvider>
          <AppInitializer userData={userData?.id ? userData : undefined} />
          <section className='flex flex-col'>
            <Navbar />
            {children}
            <Footer />
          </section>
          <Toaster />
        </ReduxProvider>
      </body>
    </html>
  )
}
