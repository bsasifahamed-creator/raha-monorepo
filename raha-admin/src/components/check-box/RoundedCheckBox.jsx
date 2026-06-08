import { cn } from '@/utils/class-utils'
import React from 'react'
import { RoundedCheckBoxTick } from '../Icons'

export default function RoundedCheckBox({checked=false, className}) {
  return (
    <div className={cn('w-fit ml-auto', className)}>
      {
        checked?<RoundedCheckBoxTick width={21} height={21} />:<div className='w-[21px] aspect-square rounded-full border border-[#B9B9B9]'></div>
      }
    </div>
  )
}
