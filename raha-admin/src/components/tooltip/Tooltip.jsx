'use client'
import {
  TOOLTIP_ALIGNMENTS,
  TOOLTIP_SIDES
} from '@/constants/tooltip/tooltip-constants'
import { cn } from '@/utils/class-utils'
import {
  getTooltipArrowPoitions,
  getTooltipPositions
} from '@/utils/tootip-utils'
import React, { useEffect, useRef, useState } from 'react'

/**
 * @typedef {'top' | 'bottom' | 'left' | 'right'} TooltipSide
 * @typedef {'start' | 'center' | 'end'} TooltipAlignment
 */

/**
 * Tooltip component to show contextual info on hover or focus.
 *
 * @param {Object} props
 * @param {string} [props.className] - Additional CSS classes for tooltip
 * @param {React.ReactNode} props.children - The element that triggers the tooltip
 * @param {string} [props.title=''] - Tooltip text/content
 * @param {number} [props.delay=700] - Delay before showing tooltip (ms)
 * @param {string} [props.containerClassName] - Additional container class
 * @param {TooltipSide} [props.side='top'] - Side of the tooltip
 * @param {TooltipAlignment} [props.align='center'] - Alignment of tooltip on side
 * @param {number} [props.offset=8] - Space between tooltip and trigger
 *
 * @returns {JSX.Element}
 */
const Tooltip = ({
  className,
  children,
  content = '',
  delay = 700,
  containerClassName,
  side = TOOLTIP_SIDES.TOP,
  align = TOOLTIP_ALIGNMENTS.CENTER,
  offset = 8,
  showTail = true,
  tailClassName
}) => {
  const [showTooltip, setShowTooltip] = useState(false)
  const [position, setPosition] = useState({})
  const [arrowPositions, setArrowPositions] = useState({})
  const [timer, setTimer] = useState(null)
  const containerRef = useRef(null)

  const handleMouseEnter = () => {
    if (containerRef?.current) {
      const newTimer = setTimeout(() => {
        const rect = containerRef.current?.getBoundingClientRect()
        if (!rect) return
        setPosition(getTooltipPositions(side, align, rect, offset))
        setArrowPositions(getTooltipArrowPoitions(side, align))
        setShowTooltip(true)
      }, delay)
      setTimer(newTimer)
    }
  }

  const handleClose = () => {
    clearTimeout(timer)
    setTimer(null)
    setShowTooltip(false)
  }

  useEffect(() => {
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [timer])
  return (
    <div
      ref={containerRef}
      className={cn('relative w-fit group', containerClassName)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleClose}
    >
      {children}
      {showTooltip && content && (
        <div className={cn('fixed z-50 hidden  group-hover:block')} style={position}>
          {showTail && (
            <div className="absolute" style={arrowPositions}>
              <div
                className={cn(
                  'w-[12px] h-[12px]  bg-[#313131] rotate-45 rounded-[2px]',
                  tailClassName
                )}
              ></div>
            </div>
          )}
          <div
            className={cn(
              'py-2 px-4 rounded-md bg-[#313131] text-xs text-white shadow-lg text-center z-50',
              className
            )}
          >
            {content}
          </div>
        </div>
      )}
    </div>
  )
}

export default Tooltip
