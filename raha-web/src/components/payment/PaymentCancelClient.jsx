'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Cookies from 'js-cookie'

import MainButton from '@/components/core/MainButton'
import { USER_ROLE } from '@/constants/app-constants'
import { userRoleKey } from '@/constants/api-constants'
import paymentTransaction from '@/api/paymentTransaction'
import { makeProfilePOSTCall } from '@/helpers/api/api-call-handlers-client'

export default function PaymentCancelClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const userRole = Cookies.get(userRoleKey)

  useEffect(() => {
    const paymentId = localStorage.getItem('pendingPaymentId')

    if (paymentId || sessionId) {
      const cancelPayment = async () => {
        try {
          await makeProfilePOSTCall({
            urlPath: paymentTransaction.cancel,
            urlPrefix: USER_ROLE[userRole],
            reqBody: { 
              paymentTransactionId: paymentId,
              stripeSessionId: sessionId
            }
          })
          // Clean up after successful cancellation call
          if (paymentId) localStorage.removeItem('pendingPaymentId')
        } catch (error) {
          console.error('Error cancelling payment:', error)
        }
      }

      cancelPayment()
    }
  }, [userRole, sessionId])

  return (
    <section className='flex min-h-svh items-center justify-center px-4 pt-28 pb-8'>
      <div className='flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-sm'>
        <div className='flex h-16 w-16 items-center justify-center rounded-full bg-yellow-500/10'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-8 w-8 text-yellow-400'
            fill='none'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z'
            />
          </svg>
        </div>

        <div className='flex flex-col gap-2'>
          <h1 className='font-cygre-semibold text-xl text-white'>
            Payment Cancelled
          </h1>
          <p className='font-cygre-book text-sm text-white/60'>
            Your payment was cancelled. No charges were made. You can try again
            anytime.
          </p>
        </div>

        <div className='flex gap-4'>
          <MainButton
            variant='secondary'
            onClick={() => router.push('/')}
            className='h-12 bg-transparent !text-white/40 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.1)] backdrop-blur-sm'
          >
            Return Home
          </MainButton>
          <MainButton onClick={() => router.back()} className='h-12'>
            Try Again
          </MainButton>
        </div>
      </div>
    </section>
  )
}
