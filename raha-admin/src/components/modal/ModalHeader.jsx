import { cn } from '@/utils/class-utils'
import React from 'react'
import { XIcon2 } from '../Icons'

const ModalHeader = ({
  title = '',
  description = 'Ensure all information is accurate and complete.',
  className,
  icon: Icon,
  noIconContainer = false,
  iconClassName,
  iconWdth = 24,
  iconHeight = 24,
  haveClose,
  closeModal
}) => {
  return (
    <div className="flex gap-5 items-start">
      {!!Icon && (
        <IconContainer noIconContainer={noIconContainer}>
          <Icon
            width={iconWdth}
            height={iconHeight}
            className={iconClassName}
          />
        </IconContainer>
      )}
      <div
        className={cn(
          'flex flex-col gap-1 pb-5 border-b border-[#E7E7E7] grow',
          className
        )}
      >
        <h3 className="text-primary_text font-semibold text-lg ">{title}</h3>
        <p className="text-xs text-secondary_text">{description}</p>
      </div>
      {haveClose && (
        <button
          onClick={closeModal}
          className="cursor-pointer text-[#5C5C5C]"
          aria-label="Close"
          type="button"
        >
          <XIcon2 />
        </button>
      )}
    </div>
  )
}

export const IconContainer = ({ children, noIconContainer, className }) => {
  return !noIconContainer ? (
    <div
      className="p-[1px] h-fit rounded-[8px] shrink-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.25) 2.5%, rgba(255,255,255,0.8) 100%)'
      }}
    >
      <div
        className={cn('p-2 h-fit rounded-[8px] text-primary', className)}
        style={{
          background:
            'linear-gradient(180deg, rgba(62, 148, 202, 0.1) 32.81%, rgba(38, 34, 98, 0.1) 100%), conic-gradient(from 180deg at 50% 16.25%, #F9FEFF 0deg, #ECD4FF 360deg)'
        }}
      >
        {children}
      </div>
    </div>
  ) : (
    children
  )
}

export default ModalHeader
