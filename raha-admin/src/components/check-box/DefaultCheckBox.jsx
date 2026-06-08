import { useMemo } from 'react'
const DefaultCheckBox = ({
  onChange = () => {},
  label,
  checked = false,
  value,
  labelBefore = false,
  className = '',
  labelClassName = '',
  sr_only: srOnly = false
}) => {
  const CheckBoxContainer = useMemo(
    () =>
      function Container({ children }) {
        if (label) {
          return <div className='flex gap-2 py-2 items-center'>{children}</div>
        }
        return children
      },
    []
  )
  return (
    <CheckBoxContainer>
      <input
        checked={checked}
        value={value}
        type='checkbox'
        onClick={onChange}
        className={`appearance-none relative cursor-pointer checked:after:rounded-sm after:h-4 after:w-2 after:text-base after:text-black inline-flex text-center justify-center items-center checked:bg-primary checked:after:mb-[3px] checked:after:h-[10px] after:absolute checked:after:w-[6px] checked:after:border-b-[2px] checked:after:border-white checked:after:border-r-[2px] checked:after:rotate-[48deg]
      ${className} border border-[#B4B4B4] w-[16px] h-[16px] rounded-md ${
          checked ? 'bg-primary border-0' : ''
        }`}
      />
      {label && (
        <label
          htmlFor=''
          className={`text-text ${labelBefore ? 'order-first' : ''} ${
            srOnly ? 'sr-only' : undefined
          } ${labelClassName}`}
        >
          {label}
        </label>
      )}
    </CheckBoxContainer>
  )
}
export default DefaultCheckBox