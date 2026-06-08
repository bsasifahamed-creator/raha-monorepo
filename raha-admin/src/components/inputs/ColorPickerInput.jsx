'use client'
import { cn } from '@/utils/class-utils'
import React, { useState, useEffect } from 'react'
import InputWrapper from './InputWrapper'
import { Controller } from 'react-hook-form'

const ColorPickerInput = ({
  id,
  name,
  type,
  placeholder,
  value,
  className,
  wrapperClassName,
  onChange,
  register,
  iconClassName,
  onAppendIconClick,
  options,
  onPhoneCodeChange,
  phoneCodeValue,
  control,
  rules,
  disabled = false,
  noContainer,
  selectName,
  customComponent,
  ...props
}) => {
  const [hexValue, setHexValue] = useState(value)
  
  // Update internal state when form value changes
  useEffect(() => {
    if (value && /^#[0-9A-F]{6}$/i.test(value)) {
      setHexValue(value)
    }
  }, [value])

  const handleColorChange = (e, field) => {
    const newColor = e.target.value.toUpperCase()
    setHexValue(newColor)
    field.onChange(newColor)
  }

  const handleInputChange = (e, field) => {
    let inputValue = e.target.value
    
    // Only allow hex characters and #
    inputValue = inputValue.replace(/[^0-9A-F#]/gi, '')
    
    // Ensure it starts with #
    if (!inputValue.startsWith('#')) {
      inputValue = '#' + inputValue
    }
    
    // Limit length to 7 characters (# + 6 digits)
    if (inputValue.length > 7) {
      inputValue = inputValue.substring(0, 7)
    }
    
    setHexValue(inputValue)
    
    // Only update form value if it's a valid hex color
    if (/^#[0-9A-F]{6}$/i.test(inputValue)) {
      field.onChange(inputValue)
    } else {
      field.onChange(inputValue) // Still allow partial input
    }
  }

  return (
    <div className="flex gap-2">
      <InputWrapper className={'w-full'}>
        <Controller
          name={name}
          control={control}
          rules={rules}
          render={({ field }) => (
            <input
              id={id}
              name={name}
              disabled={disabled}
              placeholder={placeholder || '#FFFFFF'}
              type="text"
              className={cn(
                'outline-none w-full bg-transparent placeholder:text-xxs placeholder:text-placeholder p-3',
                disabled && 'cursor-not-allowed'
              )}
              value={hexValue}
              onChange={(e) => handleInputChange(e, field)}
              {...props}
            />
          )}
        />
      </InputWrapper>
      
      <InputWrapper className={'flex justify-center items-center p-1'}>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <div>
              <label
                htmlFor={`${id}-color-picker`}
                className="h-[34px] cursor-pointer block w-[34px] border border-[#CCCCCC] rounded-[5px]"
                style={{ backgroundColor: hexValue }}
              ></label>
              
              <input
                id={`${id}-color-picker`}
                className="sr-only"
                type="color"
                value={hexValue}
                onChange={(e) => handleColorChange(e, field)}
                disabled={disabled}
              />
            </div>
          )}
        />
      </InputWrapper>
    </div>
  )
}

export default ColorPickerInput