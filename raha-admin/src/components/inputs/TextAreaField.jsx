'use client'
import { cn } from '@/utils/class-utils'
import InputWrapper from './InputWrapper'

const TextAreaField = ({
  ref,
  id,
  name,
  type,
  placeholder,
  value,
  label,
  className,
  wrapperClassName,
  onChange,
  registerFn,
  onAppendIconClick,
  ...props
}) => {
  return (

    <div>
       {label && (
        <label
          htmlFor={id || name}
          className="text-[12px] font-medium text-[#666F8D]"
        >
          {label}
        </label>
      )}

      <InputWrapper className={wrapperClassName}>
      <textarea
        ref={ref}
        name={name}
        type={type}
        id={id || name}
        className={cn(
          'outline-none w-full bg-transparent placeholder:text-xxs placeholder:text-placeholder p-3',
          className
        )}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...registerFn}
        {...props}
      />
    </InputWrapper>

    </div>
    
  )
}

export default TextAreaField
