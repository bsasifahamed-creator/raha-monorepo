'use client'

import { useState } from 'react'
import { toast } from 'sonner'

import { cn } from '@/lib/utils'
import enquiry from '@/api/enquiry'
import InputField from '../core/InputField'
import { useAppForm } from '@/hooks/useAppForm'
import FadeUpSection from '../core/FadeUpAnimation'
import MainButton from '@/components/core/MainButton'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { makeGeneralPOSTCall } from '@/helpers/api/api-call-handlers-client'
import { contactValidationSchema } from '@/validation/contactValidationSchema'
import { sanitizeResponseMessage, sanitizeString } from '@/utils/string-utils'

export default function GetInTouchForm() {
  const [isLoading, setLoading] = useState(false)

  const { handleSubmit, register, isDirty, errors, reset } = useAppForm({
    validation: contactValidationSchema,
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      message: ''
    }
  })

  const FORM_FIELDS = [
    {
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Enter First Name'
    },
    {
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Enter Last Name'
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'Enter Email'
    },
    {
      name: 'phoneNumber',
      type: 'number',
      label: 'Phone',
      placeholder: 'Enter Phone Number'
    }
  ]

  const onSubmit = (data) => {
    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: enquiry.insert,
      reqBody: {
        firstName: sanitizeString(data.firstName),
        lastName: sanitizeString(data.lastName),
        email: sanitizeString(data.email),
        phoneNumber: sanitizeString(data.phoneNumber),
        message: sanitizeString(data.message)
      },
      successCallBack: () => {
        toast.success('Successfully Submitted')
        reset()
      },
      errorCallBack: (error) => {
        toast.error(sanitizeResponseMessage(error?.message))
      },
      finalCallBack: () => setLoading(false)
    })
  }

  return (
    <FadeUpSection>
      <Card className='w-full border-[#FFFFFF1A] bg-[linear-gradient(180deg,#FAFAFA0F,#FFFFFF1C] p-4 sm:p-6 lg:p-8'>
        <CardContent className='p-0'>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-5'
          >
            <div className='grid grid-cols-1 gap-x-3 gap-y-5 lg:grid-cols-2'>
              {FORM_FIELDS.map((field) => (
                <div key={field.name} className='flex flex-col gap-2'>
                  <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
                    {field.label}
                  </span>

                  <InputField
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    registerFn={register(field.name)}
                    className={cn(
                      'font-cygre-book rounded-[8px] border-[#FFFFFF1A] bg-[#423D3C] py-3 placeholder:text-sm'
                    )}
                  />

                  {errors[field.name] && (
                    <p className='font-cygre-medium text-xs text-red-500'>
                      {errors[field.name].message}
                    </p>
                  )}
                </div>
              ))}

              <div className='col-span-full flex flex-col gap-2'>
                <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
                  Message
                </span>
                <textarea
                  rows={6}
                  {...register('message')}
                  placeholder={'Enter Message'}
                  className='font-cygre-book w-full resize-none rounded-[8px] border border-[#FFFFFF1A] bg-[#423D3C] p-3 text-base leading-[1.2] text-white placeholder-white/50 outline-0 backdrop-blur-2xl placeholder:text-sm focus:ring-0 sm:text-lg md:px-5 md:py-4'
                />

                {errors.message && (
                  <p className='font-cygre-medium text-xs text-red-500'>
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            <div className='h-px w-full bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_100%)]' />

            <CardFooter className='gap-3 p-0'>
              <MainButton
                type='submit'
                isLoading={isLoading}
                disabled={!isDirty}
              >
                Submit
              </MainButton>

              <p className='text-xs text-[#888888]'>
                We'll get back to you within 24-48 hours.
              </p>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </FadeUpSection>
  )
}
