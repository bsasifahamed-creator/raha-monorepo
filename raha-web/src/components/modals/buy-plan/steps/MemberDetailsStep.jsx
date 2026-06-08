import React from 'react'
import InputField from '@/components/core/InputField'
import { DatePicker } from '@/components/core/DatePicker'

export default function MemberDetailsStep({
  memberDetails,
  setMemberDetails,
  errors,
  setErrors,
  isMember,
  user
}) {
  const fields = [
    {
      label: 'Full Name',
      key: 'fullName',
      type: 'text',
      placeholder: 'Enter Full Name'
    },
    {
      label: 'WhatsApp Number',
      key: 'phoneNumber',
      type: 'tel',
      placeholder: 'Enter WhatsApp Number'
    },
    {
      label: 'Email Address',
      key: 'email',
      type: 'email',
      placeholder: 'Enter Email ID'
    },
    {
      label: 'Date of Birth',
      key: 'dateOfBirth',
      type: 'date',
      placeholder: 'Choose Date'
    },
    {
      label: 'Emirates ID (Optional)',
      key: 'emiratesId',
      type: 'text',
      placeholder: 'Enter Emirated ID'
    }
  ]
  return (
    <div className='flex flex-col gap-5'>
      <div className='grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3'>
        {fields.map((field) => (
          <div key={field.key} className='flex flex-col gap-2'>
            <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
              {field.label}
            </span>
            {field.type === 'date' ? (
              <DatePicker
                value={
                  memberDetails[field.key] instanceof Date &&
                  !Number.isNaN(memberDetails[field.key].getTime())
                    ? memberDetails[field.key]
                    : undefined
                }
                defaultMonth={
                  memberDetails[field.key] instanceof Date &&
                  !Number.isNaN(memberDetails[field.key].getTime())
                    ? memberDetails[field.key]
                    : new Date()
                }
                disabled={{ after: new Date() }}
                onChange={(e) => {
                  setErrors((prev) => {
                    const next = { ...prev }
                    delete next[field.key]
                    return next
                  })
                  setMemberDetails({
                    ...memberDetails,
                    [field.key]: e
                  })
                }}
                className='font-cygre-book rounded-[8px] py-3 placeholder:text-sm'
              />
            ) : (
              <InputField
                type={field.type}
                maxLength={field.key === 'phoneNumber' ? 10 : undefined}
                placeholder={field.placeholder}
                value={memberDetails[field.key]}
                disabled={
                  isMember &&
                  field.key === 'phoneNumber' &&
                  Boolean(user?.phoneNumber)
                }
                onChange={(e) => {
                  setErrors((prev) => {
                    const next = { ...prev }
                    delete next[field.key]
                    return next
                  })
                  let value = e.target.value
                  if (field.key === 'phoneNumber') {
                    value = value.replace(/\D/g, '').slice(0, 10)
                  }
                  setMemberDetails({
                    ...memberDetails,
                    [field.key]: value
                  })
                }}
                className='font-cygre-book rounded-[8px] py-3 placeholder:text-sm'
              />
            )}

            {errors[field.key] && (
              <p className='font-cygre-medium text-xs text-red-500'>
                {errors[field.key]}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
