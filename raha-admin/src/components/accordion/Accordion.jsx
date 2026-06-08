'use client'
import { cn } from '@/utils/class-utils'
import React, { cloneElement, useState } from 'react'
import AccordionBody from './AccordionBody'
import AccordionHeader from './AccordionHeader'

const Accordion = ({
  children,
  headerParams = {
    title: undefined,
    className: undefined,
    icon: undefined
  },
  className,
  defaultOpen = false,
  ref
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const header = getChildrenDisplayName(children, 'Header')
  const body = getChildrenDisplayName(children, 'Body')

  return (
    <div
      className={cn(
        'bg-white border border-[#E3E6EA] shadow-card rounded-2xl p-3 flex flex-col gap-2.5',
        className
      )}
      ref={ref}
    >
      {header &&
        cloneElement(header, {
          isOpen,
          setIsOpen,
          headerParams
        })}

      {body &&
        cloneElement(body, {
          isOpen,
          setIsOpen
        })}
    </div>
  )
}

AccordionHeader.displayName = 'Header'
Accordion.Header = AccordionHeader

AccordionBody.displayName = 'Body'
Accordion.Body = AccordionBody

export default Accordion

const getChildrenDisplayName = (children, displayName) =>
  React.Children.toArray(children).find(
    (child) => child?.type?.displayName === displayName
  )
