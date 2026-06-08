'use client'

import { useState } from 'react'
import { z } from 'zod'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'

import auth from '@/api/auth'
import { cn } from '@/lib/utils'
import customer from '@/api/customer'
import OtpInput from '../core/OtpInput'
import InputField from '../core/InputField'
import MainButton from '../core/MainButton'
import { Dialog } from '@/components/ui/dialog'
import { useAppForm } from '@/hooks/useAppForm'
import { loginUser } from '@/store/slices/userSlice'
import { sanitizeString } from '@/utils/string-utils'
import { otpValidationSchema } from '@/validation/otpValidationSchema'
import { makeGeneralPOSTCall } from '@/helpers/api/api-call-handlers-client'
import { setAccessTokenOnApp } from '@/helpers/auth/get-auth-headers-client'

const schema = z.object({
  fullName: z.string().min(1, 'Name is required'),
  phoneNumber: z
    .string()
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  email: z.email('Invalid email address')
})

export default function MemberRegisterModal({ open, onClose, openLogin }) {
  const dispatch = useDispatch()

  const [step, setStep] = useState('form')
  const [memberData, setMemberData] = useState(null)
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { register, handleSubmit, errors, isSubmitting } = useAppForm({
    validation: schema,
    defaultValues: { fullName: '', phoneNumber: '', email: '' }
  })

  const handleSendOTP = (data) => {
    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: customer.insert,
      reqBody: {
        fullName: sanitizeString(data.fullName),
        phoneNumber: sanitizeString(data.phoneNumber),
        email: sanitizeString(data.email)
      },
      successCallBack: ({ addedData }) => {
        setMemberData(addedData)

        makeGeneralPOSTCall({
          urlPath: auth.sendOtp,
          reqBody: {
            action: 'register',
            phoneNumber: sanitizeString(data.phoneNumber)
          },
          successCallBack: () => setStep('otp'),
          errorCallBack: (error) =>
            toast.error(error?.message, 'Failed to send OTP. Try again later'),
          finalCallBack: () => setLoading(false)
        })
      },
      errorCallBack: (error) => {
        toast.error(error?.message)
        setLoading(false)
      }
    })
  }

  const handleVerifyOTP = (otpValue) => {
    if (!memberData) return

    const result = otpValidationSchema.safeParse({ otp: otpValue })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: auth.verifyOtp,
      reqBody: {
        phoneNumber: sanitizeString(memberData?.phoneNumber),
        otp: sanitizeString(otpValue)
      },
      successCallBack: ({ data }) => {
        // debugger
        toast.success('Registration successful')
        setAccessTokenOnApp(data?.accessToken, 'Member')
        dispatch(loginUser({ user: data?.user }))
        onClose()
      },
      errorCallBack: (error) =>
        toast.error(error?.message, 'Failed to verify OTP. Try again later'),
      finalCallBack: () => setLoading(false)
    })
  }

  const FORM_FIELDS = [
    {
      label: 'Full Name',
      placeholder: 'Enter Name',
      name: 'fullName'
    },
    {
      type: 'tel',
      label: 'WhatsApp Number',
      placeholder: 'Enter WhatsApp Number',
      name: 'phoneNumber'
    },
    {
      label: 'Email Address',
      placeholder: 'Enter Email Address',
      name: 'email'
    }
  ]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Content
        className={cn(
          'flex flex-col gap-5 transition-none',
          step === 'form' ? 'xl:min-w-[610px]' : 'w-[400px]'
        )}
      >
        <Dialog.Header>
          <Dialog.Title>Registration</Dialog.Title>
        </Dialog.Header>

        {step === 'form' ? (
          <form
            onSubmit={handleSubmit(handleSendOTP)}
            className='flex flex-col gap-5'
          >
            <div className='grid grid-cols-1 gap-3 lg:grid-cols-2'>
              {FORM_FIELDS.map((field) => (
                <div key={field.name} className='flex flex-col gap-2'>
                  <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
                    {field.label}
                  </span>

                  <InputField
                    name={field.name}
                    type={field.type}
                    maxLength={field.name === 'phoneNumber' ? 10 : undefined}
                    placeholder={field.placeholder}
                    registerFn={register(field.name, {
                      onChange: (e) => {
                        if (field.name === 'phoneNumber') {
                          const value = e.target.value.replace(/\D/g, '')
                          e.target.value = value.slice(0, 10)
                        }
                      }
                    })}
                    className='font-cygre-book rounded-[8px] border-white/10 bg-[#423D3C] py-3 !text-sm'
                  />

                  {errors[field.name] && (
                    <p className='font-cygre-medium text-xs text-red-500'>
                      {errors[field.name].message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className='flex items-center justify-between gap-2'>
              <p className='font-cygre-semibold text-xs text-white/60'>
                Already a member?{' '}
                <span
                  onClick={() => {
                    onClose()
                    openLogin('Member')
                  }}
                  className='cursor-pointer text-white duration-200 hover:text-[#D180FF]'
                >
                  Log in{' '}
                </span>
                to your account.
              </p>
              <MainButton type='submit' isLoading={isSubmitting}>
                Send OTP
              </MainButton>
            </div>
          </form>
        ) : (
          <OtpInput
            phoneNumber={memberData?.phoneNumber}
            error={error}
            setError={setError}
            onEdit={() => setStep('form')}
            onVerify={handleVerifyOTP}
            onResend={() => handleSendOTP(memberData)}
            buttonText='Register'
            isLoading={isLoading}
          />
        )}
      </Dialog.Content>
    </Dialog>
  )
}
