import React from 'react'
import { cn } from '@/utils/class-utils'

const FormLabel = ({ label, className }) => {
  return (
    label && (
      <label
        className={cn('text-xs  font-medium text-secondary_text', className)}
      >
        {label}
      </label>
    )
  )
}

export default FormLabel
