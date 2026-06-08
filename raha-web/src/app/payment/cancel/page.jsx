import { Suspense } from 'react'
import PaymentCancelClient from '@/components/payment/PaymentCancelClient'

export const metadata = {
  title: 'Payment Cancelled - Raha',
  description: 'Your payment was cancelled. No charges were made.'
}

export default function PaymentCancelPage() {
  return (
    <Suspense
      fallback={
        <section className='flex min-h-svh items-center justify-center pt-28 pb-8'>
          <div className='flex flex-col items-center gap-4'>
            <div className='h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-[#6B4DB7]' />
            <p className='font-cygre-book text-sm text-white/60'>Loading...</p>
          </div>
        </section>
      }
    >
      <PaymentCancelClient />
    </Suspense>
  )
}
