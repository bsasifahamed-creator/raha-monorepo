import { cn } from '@/utils/class-utils'
import { Calendar } from '../Icons'
import BaseDateField from './base/BaseDateField'
import InputWrapper from './InputWrapper'

const DateField = ({
  name,
  placeholder,
  onChange,
  value,
  isRange = false,
  disabled = false,
  className,
  ...props
}) => {
  return (
    <InputWrapper className={'pe-3'}>
      <BaseDateField
        showChevronIon={false}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        value={value}
        isRange={isRange}
        wrapperClassName={'w-full'}
        className={cn('p-3 cursor-pointer', disabled && 'cursor-not-allowed')}
        disabled={disabled}
        {...props}
      />
      <label
        disabled={disabled}
        htmlFor={name}
        className={cn(!disabled && 'cursor-pointer')}
      >
        <Calendar
          height={16}
          width={16}
          className={'text-secondary_text mt-3'}
        />
      </label>
    </InputWrapper>
  )
}

export default DateField
