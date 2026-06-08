import { cn } from '@/utils/class-utils'
import React, { useEffect, useRef, useState } from 'react'

const AccordionBody = ({ children, className, isOpen, maxHeight }) => {
  const ref = useRef(null)
  const [height, setHeight] = useState(0)
  const [shouldRender, setShouldRender] = useState(isOpen)

  const TRANSITION_DURATION = 300

  useEffect(() => {
    if (isOpen) {
      // Use passed maxHeight or content height
      setShouldRender(true)
      if (shouldRender) {
        setHeight(maxHeight ?? ref.current.scrollHeight)
      }
    } else {
      setHeight(0)
      setTimeout(() => setShouldRender(false), TRANSITION_DURATION - 100)
    }
  }, [isOpen, maxHeight, shouldRender])

  return (
    shouldRender && (
      <div
        style={{
          maxHeight: `${height}px`,
          overflowY: isOpen && maxHeight ? 'auto' : 'hidden',
          transition: `max-height ${TRANSITION_DURATION}ms ease`
        }}
        className={cn('transition-all', className)}
      >
        <div ref={ref}>{children}</div>
      </div>
    )
  )
}

export default AccordionBody
