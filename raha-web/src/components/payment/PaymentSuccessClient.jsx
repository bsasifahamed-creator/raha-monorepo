'use client'

import { useEffect, useState, useRef, Fragment } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSelector } from 'react-redux'
import Cookies from 'js-cookie'

import { dateConvert } from '@/utils/date-utils'
import MainButton from '@/components/core/MainButton'
import { USER_ROLE } from '@/constants/app-constants'
import { userRoleKey } from '@/constants/api-constants'
import paymentTransaction from '@/api/paymentTransaction'
import { PaymentSuccessIcon } from '@/components/icons/Icons'
import { makeProfileGETCall } from '@/helpers/api/api-call-handlers-client'
import DownloadCardButton from '@/components/member/DownloadCardButton'

const POLL_INTERVAL = 2000
const MAX_POLL_ATTEMPTS = 60

export default function PaymentSuccessClient() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')

  const userRole = Cookies.get(userRoleKey)
  const { user } = useSelector((state) => state?.user)
  const isMember = userRole === 'Member'

  const [status, setStatus] = useState('loading')
  const [paymentData, setPaymentData] = useState(null)
  const [error, setError] = useState(null)
  const pollCountRef = useRef(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    const paymentId = localStorage.getItem('pendingPaymentId')

    if (!paymentId && !sessionId) {
      setError('No payment information found. Please try again.')
      return
    }

    const pollPaymentStatus = async () => {
      try {
        const { responseData } = await makeProfileGETCall({
          urlPath: paymentTransaction.status,
          urlPrefix: USER_ROLE[userRole],
          reqBody: {
            paymentTransactionId: paymentId,
            stripeSessionId: sessionId
          }
        })

        const currentStatus = responseData?.data?.paymentStatus

        if (currentStatus === 'Paid') {
          setStatus('success')
          setPaymentData(responseData?.data)
          // Don't remove immediately to allow for refreshes
          clearInterval(intervalRef.current)
          return
        }

        if (currentStatus === 'Failed' || currentStatus === 'Expired') {
          setStatus('failed')
          setError(
            currentStatus === 'Expired'
              ? 'Your checkout session has expired. Please try again.'
              : 'Payment failed. Please try again.'
          )
          localStorage.removeItem('pendingPaymentId')
          clearInterval(intervalRef.current)
          return
        }

        // Still Pending — keep polling
        pollCountRef.current += 1
        if (pollCountRef.current >= MAX_POLL_ATTEMPTS) {
          setError('Payment verification timed out. Please contact support.')
          clearInterval(intervalRef.current)
        }
      } catch (err) {
        pollCountRef.current += 1
        if (pollCountRef.current >= MAX_POLL_ATTEMPTS) {
          setError('Unable to verify payment. Please contact support.')
          clearInterval(intervalRef.current)
        }
      }
    }

    // Initial poll
    pollPaymentStatus()

    // Start interval polling
    intervalRef.current = setInterval(pollPaymentStatus, POLL_INTERVAL)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [userRole])

  // Error / Failed state
  if (error) {
    return (
      <section className='flex min-h-svh items-center justify-center px-4 pt-28 pb-8'>
        <div className='flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-red-500/20 bg-red-500/5 p-8 text-center backdrop-blur-sm'>
          <div className='flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-8 w-8 text-red-400'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </div>
          <div className='flex flex-col gap-2'>
            <h2 className='font-cygre-semibold text-xl text-white'>
              Payment Issue
            </h2>
            <p className='font-cygre-book text-sm text-white/60'>{error}</p>
          </div>
          <MainButton onClick={() => router.push('/')} className='h-12'>
            Return Home
          </MainButton>
        </div>
      </section>
    )
  }

  // Success state
  if (status === 'success') {
    return (
      <section className='flex min-h-svh items-center justify-center px-4 pt-28 pb-8'>
        <div className='flex w-full max-w-lg flex-col items-center gap-6 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(145,255,0,0.16)_0%,rgba(255,255,255,0)_47.22%),linear-gradient(180deg,rgba(250,250,250,0.012)_0%,rgba(255,255,255,0.022)_100%)] p-8 text-center backdrop-blur-sm'>
          <PaymentSuccessIcon />

          <div className='flex flex-col items-center gap-2'>
            <h1 className='font-cygre-medium text-[32px] text-white'>
              Payment Successful
            </h1>
            <p className='font-cygre-medium text-xl text-white'>
              {user?.fullName
                ? `Welcome, ${user.fullName}!`
                : 'Welcome!'}
            </p>
          </div>

          <p className='font-cygre-book text-sm text-white/60'>
            Your {paymentData?.planName || 'digital'} card is now active.
            We&apos;ve also sent it to your WhatsApp and email with a QR code.
          </p>

          <div className='flex w-full flex-col gap-1.5'>
            {[
              {
                label: 'Order ID',
                value: paymentData?.refNo || paymentData?._id
              },
              {
                label: 'Paid at',
                value: dateConvert(
                  paymentData?.createdAt,
                  'DD/MM/YYYY, hh:mm A'
                )
              },
              { label: 'Billing', value: `${paymentData?.planName} - Yearly` }
            ].map((item, index, array) => (
              <Fragment key={index}>
                <div className='flex items-center justify-between'>
                  <div className='font-cygre-medium text-sm text-[#888888]'>
                    {item.label}
                  </div>
                  <div className='font-cygre-medium text-[16px] text-white'>
                    {item.value}
                  </div>
                </div>

                {index !== array.length - 1 && (
                  <div className='h-[2px] bg-gradient-to-r from-[#FFFFFF10] to-[#fff0]'></div>
                )}
              </Fragment>
            ))}
          </div>

          <div className='mt-2 flex w-full justify-between gap-4'>
            <DownloadCardButton
              imageUrl={paymentData?.cardImageUrl}
              variant='secondary'
              className='h-12 bg-transparent !text-white/40 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.1)] backdrop-blur-sm'
            >
              Download Card
            </DownloadCardButton>

            {isMember && (
              <MainButton
                onClick={() => router.push('/dashboard/member')}
                className='h-12'
              >
                Manage My Card
              </MainButton>
            )}
          </div>
        </div>
      </section>
    )
  }

  // Loading / polling state
  return (
    <section className='flex min-h-svh items-center justify-center px-4 pt-28 pb-8'>
      <div className='flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center backdrop-blur-sm'>
        <div className='relative h-16 w-16'>
          <div className='absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#6B4DB7]' />
          <div
            className='absolute inset-2 animate-spin rounded-full border-4 border-transparent border-t-[#C664D5]'
            style={{
              animationDirection: 'reverse',
              animationDuration: '1.5s'
            }}
          />
        </div>

        <div className='flex flex-col gap-2'>
          <h2 className='font-cygre-semibold text-xl text-white'>
            Verifying Payment
          </h2>
          <p className='font-cygre-book text-sm text-white/60'>
            Please wait while we confirm your payment...
          </p>
        </div>
      </div>
    </section>
  )
}
