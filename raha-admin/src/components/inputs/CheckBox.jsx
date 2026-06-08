import { cn } from '@/utils/class-utils'
import TickIcon from '../Icons/TickIcon'

const CustomCheckbox = ({
  checked = false,
  onChange,
  disabled = false,
  className = '',
  iconClassName = '',
  ...props
}) => {
  return (
    <div
      onClick={() => !disabled && onChange?.(!checked)}
      className={cn(
        'w-5 h-5 rounded-full border border-[#ccc] flex items-center justify-center transition-colors duration-200 ',
        checked ? ' bg-white ' : ' bg-[#D9D9D9] border-[#C7C7C7]',
        disabled && 'opacity-50 cursor-not-allowed',
        !disabled && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {checked && (
        <span className={cn('text-white text-sm leading-none mt-1 ml-1', iconClassName)}>
          <TickIcon height={24} width={24} />
        </span>
      )}
    </div>
  )
}

export default CustomCheckbox
