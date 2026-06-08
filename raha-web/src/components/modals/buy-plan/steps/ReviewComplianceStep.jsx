import React from 'react'
import { cn } from '@/lib/utils'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app-constants'

import {
  DeleteIcon,
  FileUploadIcon,
  GreenCheckIcon,
  JPGIcon,
  PDFIcon,
  PNGIcon
} from '@/components/icons/Icons'

export default function ReviewComplianceStep({
  memberDetails,
  files,
  errors,
  handleFileChange,
  handleRemove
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
      type: 'number',
      placeholder: 'Enter WhatsApp Number'
    },
    {
      label: 'Email Address',
      key: 'email',
      type: 'email',
      placeholder: 'Enter Email ID'
    }
  ]

  return (
    <div className='flex flex-col gap-5'>
      <div className='grid gap-3 sm:grid-cols-2 md:grid-cols-3'>
        {fields.map((field) => (
          <div key={field.key} className='flex flex-col gap-1'>
            <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
              {field.label}
            </span>
            <span className='font-cygre-medium text-[16px] leading-[1.2] text-white'>
              {field.key === 'phoneNumber' && `${DEFAULT_COUNTRY_CODE} `}
              {memberDetails[field.key]}
            </span>
          </div>
        ))}
      </div>

      <div className='flex flex-col gap-4'>
        <Label
          htmlFor='picture'
          className={cn(
            'flex cursor-pointer flex-col items-center gap-3 rounded-[12px] border border-white/20 bg-white/11 px-6 py-4 transition-all duration-300 hover:opacity-80',
            files.length >= 2 ? 'cursor-not-allowed' : ''
          )}
        >
          <FileUploadIcon />
          <div className='flex flex-col items-center gap-1'>
            <div className='font-cygre-medium text-center text-sm text-white'>
              <span className='text-[#EE7DFF]'>Identity Verification</span>{' '}
              Upload Emirates ID or Passport (front & back)
            </div>
            <div className='text-xs text-white/40'>PDF, PNG, JPG </div>
          </div>
        </Label>
        <Input
          id='picture'
          type='file'
          className='hidden'
          multiple
          accept='.pdf,.png,.jpg,.jpeg'
          onChange={handleFileChange}
          disabled={files.length >= 2}
        />

        {files.length > 0 && (
          <div className='flex flex-col gap-2'>
            {files.map((file, index) => {
              const fileName = file.fileName
              const ext = fileName?.split('.').pop().toLowerCase()

              const getFileIcon = () => {
                if (ext === 'pdf') return <PDFIcon />
                if (['jpg', 'jpeg'].includes(ext)) return <JPGIcon />
                if (ext === 'png') return <PNGIcon />
              }

              return (
                <div
                  key={index}
                  className='flex items-center justify-between gap-3 rounded-[12px] bg-white/20 p-4'
                >
                  <div className='flex min-w-0 flex-1 items-center gap-3'>
                    {getFileIcon()}

                    <div className='flex min-w-0 flex-1 flex-col gap-1'>
                      <div
                        className='font-cygre-medium truncate overflow-hidden text-sm text-ellipsis'
                        title={fileName}
                      >
                        {fileName}
                      </div>
                      <div className='flex items-center gap-2'>
                        <div className='flex gap-1'>
                          <GreenCheckIcon />
                          <div className='font-cygre-medium text-sm text-white/60'>
                            100%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    onClick={() => handleRemove(index)}
                    className='flex-shrink-0 cursor-pointer self-start'
                  >
                    <DeleteIcon />
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {errors.documents && (
          <p className='font-cygre-medium text-xs text-red-500'>
            {errors.documents}
          </p>
        )}
      </div>

      <div className='mb-4.5 h-0.5 bg-gradient-to-r from-[#6b4db730] to-[#fff0]'></div>
    </div>
  )
}
