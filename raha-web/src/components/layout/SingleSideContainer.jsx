'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

// Using minWidth as both breakpoint and container width (Tailwind-style)
const breakpoints = [1128, 1090, 992, 768, 576]

export default function SingleSideContainer({
  children,
  className,
  side = 'left'
}) {
  const [marginValue, setMarginValue] = useState(0)

  useEffect(() => {
    const updateMargin = () => {
      const screenWidth = window.innerWidth

      // Find the largest breakpoint <= screenWidth
      const containerWidth = breakpoints.find((bp) => screenWidth >= bp)

      if (containerWidth) {
        const margin = (screenWidth - containerWidth) / 2
        setMarginValue(margin > 0 ? margin : 0)
      } else {
        setMarginValue(0) // Screens below smallest breakpoint
      }
    }

    updateMargin()
    window.addEventListener('resize', updateMargin)
    return () => window.removeEventListener('resize', updateMargin)
  }, [])

  return (
    <div
      className={cn('w-auto pl-4', className)}
      style={{ [side === 'right' ? 'marginRight' : 'marginLeft']: marginValue }}
    >
      {children}
    </div>
  )
}
