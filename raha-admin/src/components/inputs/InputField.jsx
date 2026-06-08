import { cn } from '@/utils/class-utils'
import InputWrapper from './InputWrapper'

const InputField = ({
  appendIcon,
  isDisabled,
  name,
  value,
  type,
  onChange = () => {},
  placeholder,
  ref,
  registerFn,
  className,
  onAppendIconClick,
  iconClassName,
  inputFieldClassName,
  ...otherProps
}) => {
  const AppendIcon = appendIcon
  return (
    <InputWrapper
      className={className}
      haveAppendIcon={AppendIcon ? true : false}
    >
      <input
        disabled={isDisabled}
        type={type}
        name={name}
        min={0}
        onChange={onChange}
        className={cn(
          'placeholder:text-placeholder_text w-full bg-transparent p-3 text-xs outline-none',
          inputFieldClassName,
          AppendIcon && 'pe-0'
        )}
        placeholder={placeholder}
        value={value}
        ref={ref}
        {...registerFn}
        {...otherProps}
      />

      {!!appendIcon && (
        <AppendIcon
          width={20}
          height={20}
          onClick={onAppendIconClick}
          alt='_icon'
          className={cn(
            'my-auto shrink-0 transition-all duration-150',
            onAppendIconClick &&
              'cursor-pointer hover:opacity-80 active:scale-95 active:opacity-60',
            iconClassName
          )}
        />
      )}
    </InputWrapper>
  )
}

export default InputField
