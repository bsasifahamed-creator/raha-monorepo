'use client'

import { useState } from 'react'
import { toast } from 'sonner'

import { cn } from '@/lib/utils'
import partner from '@/api/partner'
import { Dialog } from '../ui/dialog'
import MainButton from '../core/MainButton'
import InputField from '../core/InputField'
import { useAppForm } from '@/hooks/useAppForm'
import { makeGeneralPOSTCall } from '@/helpers/api/api-call-handlers-client'
import { sanitizeResponseMessage, sanitizeString } from '@/utils/string-utils'
import { partnerRequestValidationSchema } from '@/validation/partnerRequestValidationSchema'

const PartnerWithUsModal = ({ open, onClose }) => {
  const [isLoading, setLoading] = useState(false)

  const { handleSubmit, register, isDirty, errors } = useAppForm({
    validation: partnerRequestValidationSchema,
    defaultValues: {
      name: '',
      address: '',
      contactName: '',
      email: '',
      phoneNumber: ''
    }
  })

  const FORM_FIELDS = [
    {
      name: 'name',
      type: 'text',
      label: 'Name of the Facility',
      placeholder: 'Enter Facility Name'
    },
    {
      name: 'address',
      type: 'text',
      label: 'Full Address',
      placeholder: 'Enter Address'
    },

    {
      name: 'contactName',
      type: 'text',
      label: 'Contact Person Name',
      placeholder: 'Enter Contact Person Name'
    },
    {
      name: 'email',
      type: 'text',
      label: 'Contact Person Email',
      placeholder: 'Enter Contact Person Email'
    },
    {
      name: 'phoneNumber',
      type: 'tel',
      label: 'Phone No',
      placeholder: 'Enter Phone Number'
    }
  ]

  const onSubmit = (data) => {
    setLoading(true)

    makeGeneralPOSTCall({
      urlPath: partner.insert,
      reqBody: {
        name: sanitizeString(data.name),
        contactName: sanitizeString(data.contactName),
        phoneNumber: sanitizeString(data.phoneNumber),
        address: sanitizeString(data.address),
        email: sanitizeString(data.email)
      },
      successCallBack: () => {
        toast.success('Successfully Submitted')
        onClose()
      },
      errorCallBack: (error) => {
        toast.error(sanitizeResponseMessage(error?.message))
      },
      finalCallBack: () => setLoading(false)
    })
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Content className='flex flex-col gap-6 lg:min-w-[610px]'>
        <div className='flex flex-col gap-5'>
          <Dialog.Header>
            <Dialog.Title>Partner With Us</Dialog.Title>
          </Dialog.Header>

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
                    registerFn={register(field.name, {
                      onChange: (e) => {
                        if (field.name === 'phoneNumber') {
                          const value = e.target.value.replace(/\D/g, '')
                          e.target.value = value.slice(0, 10)
                        }
                      }
                    })}
                    className={cn(
                      'font-cygre-book h-10 rounded-[8px] border-[#FFFFFF1A] bg-[#423D3C] py-2 placeholder:text-sm',
                      field.className
                    )}
                  />

                  {errors[field.name] && (
                    <p className='font-cygre-medium text-xs text-red-500'>
                      {errors[field.name].message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <Dialog.Footer>
              <MainButton
                type='submit'
                isLoading={isLoading}
                disabled={!isDirty}
              >
                Submit
              </MainButton>
            </Dialog.Footer>
          </form>
        </div>
      </Dialog.Content>
    </Dialog>
  )
}

export default PartnerWithUsModal
