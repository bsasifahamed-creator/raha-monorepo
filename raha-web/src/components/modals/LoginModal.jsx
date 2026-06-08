'use client'

import { useState } from 'react'
import { z } from 'zod'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'

import auth from '@/api/auth'
import OtpInput from '../core/OtpInput'
import { useRouter } from 'next/navigation'
import MainButton from '../core/MainButton'
import InputField from '../core/InputField'
import { Dialog } from '@/components/ui/dialog'
import { loginUser } from '@/store/slices/userSlice'
import { sanitizeString } from '@/utils/string-utils'
import { otpValidationSchema } from '@/validation/otpValidationSchema'
import { makeGeneralPOSTCall } from '@/helpers/api/api-call-handlers-client'
import { setAccessTokenOnApp } from '@/helpers/auth/get-auth-headers-client'

const phoneSchema = z.object({
  phoneNumber: z
    .string()
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits')
})

const labelMap = {
  Member: 'Login',
  Affiliate: 'Affiliate Login'
}

export default function LoginModal({
  open,
  onClose,
  onSuccess,
  type,
  openAffiliateRegisterModal,
  openMemberRegisterModal
}) {
  const router = useRouter()
  const dispatch = useDispatch()

  const [step, setStep] = useState('phoneNumber') // phoneNumber, otp
  const [phoneNumber, setPhoneNumber] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setLoading] = useState(false)

  const handleSendOTP = () => {
    const result = phoneSchema.safeParse({ phoneNumber })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    makeGeneralPOSTCall({
      urlPath: auth.sendOtp,
      urlPrefix: type === 'Member' ? '/customer' : '/affiliate',
      reqBody: { phoneNumber: sanitizeString(phoneNumber) },
      successCallBack: () => setStep('otp'),
      errorCallBack: (error) =>
        toast.error(error?.message, 'Failed to send OTP. Try again later'),
      finalCallBack: () => setLoading(false)
    })
  }

  const handleVerifyOTP = (otpValue) => {
    const result = otpValidationSchema.safeParse({ otp: otpValue })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)
    makeGeneralPOSTCall({
      urlPath: auth.verifyOtp,
      urlPrefix: type === 'Member' ? '/customer' : '/affiliate',
      reqBody: {
        phoneNumber: sanitizeString(phoneNumber),
        otp: sanitizeString(otpValue)
      },
      successCallBack: ({ data }) => {
        toast.success('Logged in successfully')
        setAccessTokenOnApp(data?.accessToken, type)
        dispatch(loginUser({ user: data.user }))
        onClose()
        if (type === 'Member') {
          const hasActivePlan = !!data?.user?.activePlan?.plan
          if (hasActivePlan) {
            router.push('/dashboard/member')
          } else {
            onSuccess?.()
          }
        } else {
          router.push('/dashboard/affiliate')
        }
      },
      errorCallBack: (error) =>
        toast.error(error?.message, 'Failed to verify OTP. Try again later'),
      finalCallBack: () => setLoading(false)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Content className='flex w-[400px] flex-col gap-6'>
        <div className='flex flex-col gap-3.5'>
          <Dialog.Header>
            <Dialog.Title>{labelMap[type] || 'Login'}</Dialog.Title>
          </Dialog.Header>
        </div>

        {step === 'phoneNumber' ? (
          <div className='flex flex-col gap-6'>
            <div className='flex flex-col gap-2'>
              <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
                WhatsApp Number
              </span>

              <div className='flex items-center gap-1 rounded-[8px]'>
                <InputField
                  type='tel'
                  maxLength={10}
                  placeholder='Enter WhatsApp Number'
                  value={phoneNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '')
                    if (value.length <= 10) {
                      setPhoneNumber(value)
                    }
                  }}
                  className='font-cygre-book rounded-[8px] py-3 placeholder:text-sm'
                  autoFocus
                />
              </div>

              {error && (
                <p className='font-cygre-medium text-xs text-red-500'>
                  {error}
                </p>
              )}
            </div>

            <MainButton onClick={handleSendOTP} isLoading={isLoading}>
              Send OTP
            </MainButton>
          </div>
        ) : (
          <OtpInput
            phoneNumber={phoneNumber}
            error={error}
            setError={setError}
            onEdit={() => setStep('phoneNumber')}
            onVerify={(opt) => handleVerifyOTP(opt)}
            onResend={handleSendOTP}
            buttonText='Login'
            isLoading={isLoading}
          />
        )}

        {type === 'Member' && (
          <p className='font-cygre-semibold text-xs text-white/60'>
            New here?{' '}
            <span
              onClick={() => {
                onClose()
                openMemberRegisterModal?.()
              }}
              className='cursor-pointer text-white duration-200 hover:text-[#D180FF]'
            >
              Join us{' '}
            </span>
            and explore all the benefits!
          </p>
        )}

        {type === 'Affiliate' && (
          <p className='font-cygre-semibold text-xs text-white/60'>
            Join our affiliate network —{' '}
            <span
              onClick={() => {
                onClose()
                openAffiliateRegisterModal?.()
              }}
              className='cursor-pointer text-white duration-200 hover:text-[#D180FF]'
            >
              Sign Up Now.
            </span>
          </p>
        )}
      </Dialog.Content>
    </Dialog>
  )
}
