import Tooltip from '@/components/tooltip/Tooltip'
import { cn } from '@/utils/class-utils'
import Link from 'next/link'
import React from 'react'

const TableAction = ({
  title,
  onClick,
  href,
  isLink = false,
  children,
  className,
  Icon,
  iconParams = {},
  toolTipContainerClassName,
  ...props
}) => {
  return (
    <Tooltip containerClassName={toolTipContainerClassName} content={title}>
      {isLink ? (
        <Link
          href={href}
          className={cn('text-secondary_text', className)}
          {...props}
        >
          {children ||
            (Icon && <Icon width={16} height={16} {...iconParams} />)}
        </Link>
      ) : (
        <button
          onClick={(e)=>{e.stopPropagation(); onClick()}}
          className={cn('text-secondary_text cursor-pointer', className)}
          {...props}
        >
          {children ||
            (Icon && <Icon width={16} height={16} {...iconParams} />)}
        </button>
      )}
    </Tooltip>
  )
}
export default TableAction
