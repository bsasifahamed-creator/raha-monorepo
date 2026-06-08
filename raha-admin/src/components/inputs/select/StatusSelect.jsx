import { cn } from '@/utils/class-utils'
import React, { useMemo } from 'react'
import Select from 'react-select'
import { components } from 'react-select'
import { SelectChevron } from '../../Icons'

const StatusSelect = ({
  value,
  onChange = () => {},
  isMulti = false,
  disabled = false,
  options = [],
  className
}) => {
  // const allOptions = useMemo(() => Object.values(optionsMap), [])
  // console.log('className', className)
  // console.log('value', value)
  // console.log('options', options)
  const selectedOption = options?.find(each=>each?.value === value)
  const isDisabled = selectedOption?.disabled || disabled
  return (
    <Select
      value={selectedOption}
      options={options}
      onChange={({ value }) => onChange(value)}
      menuPosition="fixed"
      className={cn("text-center text-xs", className)}
      isDisabled={isDisabled}
      styles={{
        dropdownIndicator: (base) => ({
          ...base,
          display: isDisabled ? 'none' : 'flex',
          paddingRight: '0px'
        }),
        option: (styles, { isSelected, isFocused, data }) => {
          const option = options?.find(each=>each?.value === data.value)
          return {
            ...styles,
            fontSize: '12px',
            fontWeight: '500',
            borderRadius: '6px',
            padding: '8px 12px',
            color: option.textColor,
            backgroundColor:
              isSelected || isFocused
                ? option.bgColor
                : 'white',
            cursor: option?.disabled?'not-allowed':'pointer',
            zIndex: 1,
            filter: option?.disabled?`grayscale(100%)`:`grayscale(0%)`
          }
        },
        singleValue: (base) => ({
          ...base,
          color: selectedOption?.textColor
        }),
        control: (styles) => ({
          ...styles,
          backgroundColor: selectedOption?.bgColor,
          margin: 0,
          border: '0px solid white',
          borderColor: 'white',
          outline: 'none',
          boxShadow: 'none',
          cursor: 'pointer',
          menuPortal: (base) => ({
            ...base,
            zIndex: 9999
          })
        }),
        menu: (base) => ({
          ...base,
          right:0,
          left: 'auto',
          borderRadius: '6px',
          padding: '0px 4px',
          background: 'rgba(255, 255, 255, 1)',
          border: '1px solid rgba(233, 233, 233, 1)',
          boxShadow: '1px 2px 6px 0px rgba(0, 0, 0, 0.12)',
          minWidth: '160px'
        })
      }}
      classNames={{
        control: () =>
          cn('!rounded-md pe-2 !shadow-none !min-h-0 min-w-[118px]'),
        singleValue: () => cn('text-xs font-semibold !p-0'),
        indicatorSeparator: () => cn('hidden'),
        dropdownIndicator: () => cn('!p-0'),
        menu: () => cn('!rounded-lg')
      }}
      components={{ DropdownIndicator }}
    />
  )
}

const DropdownIndicator = (props) => {
  return (
    <components.DropdownIndicator {...props}>
      <SelectChevron height={12} width={12} className={'text-secondary_text'} />
    </components.DropdownIndicator>
  )
}

export default StatusSelect
