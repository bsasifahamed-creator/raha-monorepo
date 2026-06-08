import { cn } from '@/utils/class-utils'
import Link from 'next/link'
import React from 'react'

export default function BreadCrams({urlList = []}) {
  return (
    <div className='flex gap-1.5 font-normal text-xs text-secondary_text'>
      {
        urlList?.map((each, index)=>{
          return <Link key={index} href={each?.link}>
          <span className={cn('pr-1.5 hover:underline', each?.isActive && 'underline')} >{each?.text}</span>{
            index !== urlList?.length - 1 && <span>/</span>
          }
          </Link>
        })
      }
    </div>
  )
}
