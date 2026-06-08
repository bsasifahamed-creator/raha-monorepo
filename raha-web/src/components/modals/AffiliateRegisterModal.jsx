'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { useDispatch } from 'react-redux'
import { useRouter } from 'next/navigation'
import { Controller } from 'react-hook-form'

import auth from '@/api/auth'
import { cn } from '@/lib/utils'
import { Select } from '../ui/select'
import OtpInput from '../core/OtpInput'
import affiliate from '@/api/affiliate'
import InputField from '../core/InputField'
import MainButton from '../core/MainButton'
import { Dialog } from '@/components/ui/dialog'
import { useAppForm } from '@/hooks/useAppForm'
import affiliateType from '@/api/affiliateType'
import { loginUser } from '@/store/slices/userSlice'
import { useGeneralGETFetch } from '@/hooks/useFetch'
import { sanitizeString } from '@/utils/string-utils'
import { otpValidationSchema } from '@/validation/otpValidationSchema'
import { makeGeneralPOSTCall } from '@/helpers/api/api-call-handlers-client'
import { setAccessTokenOnApp } from '@/helpers/auth/get-auth-headers-client'
import { affiliateValidationSchema } from '@/validation/affiliateValidationSchema'

export default function AffiliateRegisterModal({ open, onClose, openLogin }) {
  const router = useRouter()
  const dispatch = useDispatch()

  const [step, setStep] = useState('form')
  const [affiliateData, setAffiliateData] = useState(null)
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { control, register, handleSubmit, errors, isSubmitting } = useAppForm({
    validation: affiliateValidationSchema,
    defaultValues: {
      name: '',
      phoneNumber: '',
      location: '',
      tlNumber: '',
      affiliateType: ''
    }
  })

  const { data: affiliateTypeList } = useGeneralGETFetch({
    endpointURL: affiliateType.listGeneral,
    skipFlag: !open,
    formatResponseCallback: ({ data }) =>
      data?.map((item) => ({
        label: item.name,
        value: item._id
      })) || [],
    errorCallBack: (error) =>
      toast.error(error?.message || 'Something went wrong')
  })

  const handleSendOTP = (data) => {
    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: affiliate.insert,
      urlPrefix: '/affiliate',
      reqBody: {
        name: sanitizeString(data.name),
        phoneNumber: sanitizeString(data.phoneNumber),
        location: sanitizeString(data.location),
        tlNumber: sanitizeString(data.tlNumber),
        affiliateType: sanitizeString(data.affiliateType)
      },
      successCallBack: ({ addedData }) => {
        setAffiliateData(addedData)

        makeGeneralPOSTCall({
          urlPath: auth.sendOtp,
          urlPrefix: '/affiliate',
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
    if (!affiliateData) return

    const result = otpValidationSchema.safeParse({ otp: otpValue })
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: auth.verifyOtp,
      urlPrefix: '/affiliate',
      reqBody: {
        phoneNumber: sanitizeString(affiliateData?.phoneNumber),
        otp: sanitizeString(otpValue)
      },
      successCallBack: ({ data }) => {
        toast.success('Registration successful')
        setAccessTokenOnApp(data?.accessToken, 'Affiliate')
        dispatch(loginUser({ user: data?.user }))
        onClose()

        router.push('/dashboard/affiliate')
      },
      errorCallBack: (error) =>
        toast.error(error?.message, 'Failed to verify OTP. Try again later'),
      finalCallBack: () => setLoading(false)
    })
  }

  const FORM_FIELDS = [
    {
      label: 'Name',
      placeholder: 'Enter Name',
      name: 'name'
    },
    {
      type: 'tel',
      label: 'WhatsApp Number',
      placeholder: 'Enter WhatsApp Number',
      inputMode: 'numeric',
      name: 'phoneNumber'
    },
    {
      label: 'Location',
      placeholder: 'Enter Location',
      name: 'location'
    },
    {
      label: 'TL Number',
      placeholder: 'Enter TL Number',
      name: 'tlNumber'
    },
    {
      label: 'Type',
      type: 'select',
      options: affiliateTypeList,
      placeholder: 'Select Type',
      name: 'affiliateType'
    }
  ]

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Content
        onInteractOutside={(e) => e.preventDefault()}
        className={cn(
          'flex flex-col gap-5 transition-none',
          step === 'form' ? 'xl:min-w-[610px]' : 'w-[400px]'
        )}
      >
        <Dialog.Header>
          <Dialog.Title>Affiliate Registration</Dialog.Title>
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

                  {field.type === 'select' ? (
                    <Controller
                      name={field.name}
                      control={control}
                      render={({ field: controllerField }) => {
                        const options = Array.isArray(field.options)
                          ? field.options
                          : []
                        return (
                          <Select
                            value={controllerField.value}
                            onValueChange={controllerField.onChange}
                          >
                            <Select.Trigger className='w-full py-6 text-sm'>
                              <Select.Value placeholder={field.placeholder} />
                            </Select.Trigger>
                            <Select.Content>
                              <Select.Group>
                                {options?.map((option) => (
                                  <Select.Item
                                    key={option.value}
                                    value={option.value}
                                    className={'py-2 text-sm'}
                                  >
                                    {option.label}
                                  </Select.Item>
                                ))}
                              </Select.Group>
                            </Select.Content>
                          </Select>
                        )
                      }}
                    />
                  ) : (
                    <InputField
                      registerFn={register(field.name, {
                        onChange: (e) => {
                          if (field.name === 'phoneNumber') {
                            const value = e.target.value.replace(/\D/g, '')
                            e.target.value = value.slice(0, 10)
                          }
                        }
                      })}
                      className='font-cygre-book rounded-[8px] border-white/10 bg-[#423D3C] py-3 !text-sm'
                      {...field}
                    />
                  )}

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
                If you're already an affiliate,{' '}
                <span
                  onClick={() => {
                    onClose()
                    openLogin('Affiliate')
                  }}
                  className='cursor-pointer text-white duration-200 hover:text-[#D180FF]'
                >
                  Login to Your Account.
                </span>
              </p>

              <MainButton type='submit' isLoading={isSubmitting}>
                Send OTP
              </MainButton>
            </div>
          </form>
        ) : (
          <OtpInput
            phoneNumber={affiliateData?.phoneNumber}
            error={error}
            setError={setError}
            onEdit={() => setStep('form')}
            onVerify={handleVerifyOTP}
            onResend={() => handleSendOTP(affiliateData)}
            buttonText='Register'
            isLoading={isLoading}
          />
        )}
      </Dialog.Content>
    </Dialog>
  )
}
