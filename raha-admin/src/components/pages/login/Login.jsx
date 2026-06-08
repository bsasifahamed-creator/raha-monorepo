'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import APIEndpoints from '@/api/auth'
import { useAppForm } from '@/hooks/useAppForm'
import { loginUser } from '@/helpers/login-user'
import FormGroup from '@/components/form/FormGroup'
import { failedToast } from '@/methods/toastHelper'
import { PrimaryButton } from '@/components/button/Button'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeGeneralPOSTCall } from '@/methods/APICallHandlers'
import { setAccessTokenOnApp } from '@/methods/auth/auth-cookie'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'
import { loginValidationSchema } from '@/methods/validation/loginValidation'

export default function Login() {
  const router = useRouter()

  const [isLoading, setLoading] = useState(false)

  const { register, errors, handleSubmit } = useAppForm({
    validation: loginValidationSchema
  })

  const onSubmit = async (data) => {
    setLoading(true)

    await makeGeneralPOSTCall({
      urlPath: APIEndpoints.login,
      reqBody: {
        email: data?.email,
        password: data?.password
      },
      successCallBack: async (res) => {
        setAccessTokenOnApp(res?.data.accessToken)
        loginUser({ ...res?.data?.user })
        router.push('/dashboard')
      },
      errorCallBack: (res) => {
        failedToast(sanitizeResponseMessage(res?.message))
      },
      finalCallBack: () => {
        setLoading(false)
      }
    })
  }

  const FORM_FIELDS = [
    {
      name: 'email',
      type: FORM_FIELD_TYPES.EMAIL,
      label: 'Email',
      placeholder: 'Enter Email',
      autoComplete: 'username',
      autoFocus: true
    },
    {
      name: 'password',
      type: FORM_FIELD_TYPES.PASSWORD,
      label: 'Password',
      placeholder: 'Enter Password',
      autoComplete: 'current-password'
    }
  ]

  return (
    <>
      <div className='flex flex-col gap-1 border-b border-[#E6E6E6] pb-2'>
        <h1 className='text-primary_text text-lg font-semibold'>Login</h1>
        <h2 className='text-secondary_text text-xs'>
          Manage offers, benefits. Stay ahead
        </h2>
      </div>

      <form className='flex flex-col gap-4.5' onSubmit={handleSubmit(onSubmit)}>
        <FormGroup
          register={register}
          fields={FORM_FIELDS}
          className={'flex flex-col gap-4.5'}
          errors={errors}
        />
        <PrimaryButton isLoading={isLoading} type={'submit'} text='Login' />
      </form>
    </>
  )
}
