'use client'
import { cn } from '@/utils/class-utils'
import { MinusIcon, PlusIcon } from '../Icons'

const Incrementor = ({ value, onChange = () => {}, acceptZero = false, disabled = false }) => {
  const handleIncrement = () => {
    if (typeof value === 'number') {
      onChange(value + 1)
    } else {
      onChange(acceptZero ? 0 : 1)
    }
  }

  const handleDecrement = () => {
    if (typeof value === 'number') {
      if (acceptZero) {
        onChange(value > 0 ? value - 1 : 0)
      } else {
        onChange(value > 1 ? value - 1 : undefined)
      }
    }
  }

  const showControls =
    acceptZero ? value !== undefined : value > 0

  return (
    <div
      className={cn(
        'min-w-[93px] rounded-lg border bg-[#EFFAFF] border-[#DEF3FF] px-2 py-1.5 flex items-center justify-between gap-0.5 text-[#00AEEF] text-sm font-semibold',
        showControls && 'gap-2 bg-white border-[#B6EAFF] text-base', disabled && 'grayscale-500 pointer-events-none cursor-not-allowed'
      )}
    >
      {showControls && (
        <>
          <MinusIcon
            role="button"
            onClick={handleDecrement}
            width={20}
            height={20}
            className="cursor-pointer"
          />
          <span className="leading-5">{value ?? (acceptZero ? 0 : '')}</span>
        </>
      )}
      {!showControls && (
        <span
          role="button"
          className="cursor-pointer"
          onClick={handleIncrement}
        >
          ADD
        </span>
      )}
      <PlusIcon
        role="button"
        onClick={handleIncrement}
        width={20}
        height={20}
        className="cursor-pointer"
      />
    </div>
  )
}

export default Incrementor
