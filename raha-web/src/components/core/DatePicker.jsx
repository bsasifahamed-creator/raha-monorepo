'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover'

import { ChevronDownIcon } from 'lucide-react'

export function DatePicker({ value, onChange, id = 'date', className = '', ...props }) {
  const [open, setOpen] = useState(false)
  // console.log('value :>> ', value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          className={`${className} font-cygre-book flex h-14 w-full cursor-pointer justify-between rounded-[12px] border border-white/10 bg-white/20 px-3 py-2 text-sm leading-[1.2] text-white placeholder-white/50 backdrop-blur-2xl outline-none hover:bg-white/10 sm:text-lg md:px-5 md:py-4`}
        >
          {value ? value.toLocaleDateString() : 'Select date'}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>

      <PopoverContent className='w-auto overflow-hidden p-0' align='start'>
        <Calendar
          mode='single'
          selected={value}
          captionLayout='dropdown'
          onSelect={(date) => {
            onChange(date)
            setOpen(false)
          }}
          {...props}
        />
      </PopoverContent>
    </Popover>
  )
}
