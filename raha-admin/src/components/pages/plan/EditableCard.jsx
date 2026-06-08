'use client'
import React from 'react'
import { cn } from '@/utils/class-utils'
import { Delete, EditPencilUnderLine } from '@/components/Icons'

export default function EditableCard({ data, className, onEdit, onDelete }) {
  const { name, description } = data

  return (
    <div
      className={cn(
        'flex items-start justify-between gap-2 rounded-xl border border-[#0000001A] bg-[linear-gradient(180deg,#FFFCF2_0%,#FFFFFF_100%)] p-4.5',
        className
      )}
    >
      <div className='flex gap-2'>
        <div>
          <img src='/images/Group.png' alt='Tick' />
        </div>
        <div className='flex flex-col gap-2'>
          <p className='text-primary_text font-medium'>{name}</p>
          <p className='text-secondary_text text-xs'>{description}</p>
        </div>
      </div>

      <div className='flex gap-2'>
        <button onClick={onEdit}>
          <EditPencilUnderLine
            width={16}
            height={16}
            className='text-primary cursor-pointer'
          />
        </button>
        <button onClick={onDelete}>
          <Delete
            width={16}
            height={16}
            className='cursor-pointer text-[#B21500]'
          />
        </button>
      </div>
    </div>
  )
}
