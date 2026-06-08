import { useMemo } from 'react'
import Select from 'react-select'
import { components } from 'react-select'
import { SelectChevron } from '../../Icons'
import CreatableSelect from 'react-select/creatable'

function BasicSelectInput({
  isMulti = false,
  onChange,
  className,
  options,
  isSearchable,
  isCreatable = false,
  placeholder,
  customStyles,
  isClearable = true,
  value,
  isLoading = false,
  customClassNames,
  disabled = false,
  components: componentProps,
  hideDropdownIndicator = false,
  ...otherProps
}) {
  const SelectComponent = useMemo(() => {
    return isCreatable ? CreatableSelect : Select
  }, [isCreatable])
  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <SelectChevron
          height={12}
          width={12}
          className={'text-secondary_text'}
        />
      </components.DropdownIndicator>
    )
  }
  const selectProps = useMemo(() => {
    return
  }, [className, options, value, customStyles, disabled, customClassNames])
  return (
    <SelectComponent
      menuPosition='fixed'
      isMulti={isMulti}
      isLoading={isLoading}
      isSearchable={isSearchable}
      className={className}
      options={options}
      placeholder={placeholder}
      value={value}
      isDisabled={disabled}
      isClearable={isClearable}
      styles={{
        dropdownIndicator: (base) => ({
          ...base,
          display: disabled ? 'none' : 'flex',
          paddingRight: '0px'
        }),
        valueContainer: (styles) => ({ ...styles, padding: '0px' }),
        // option: (styles, { isDisabled }) => {
        //   return {
        //     ...styles,
        //     backgroundColor: '#666f8d',
        //     fontSize: '12px',
        //     lineHeight: '18px',
        //     cursor: isDisabled ? 'not-allowed' : 'default',
        //     zIndex: 1
        //   }
        // },

        option: (styles, { isDisabled, isFocused, isSelected }) => {
          return {
            ...styles,
            width: 'auto',
            backgroundColor: isSelected
              ? '#EDE5FF'
              : isFocused
                ? '#EDE5FF'
                : 'white',
            border: isSelected
              ? '1px soild #D5C3FF'
              : isFocused
                ? '1px soild #D5C3FF'
                : 'none',
            padding: '12px 12px',
            color: isSelected ? '#5500BD' : isFocused ? '#5500BD' : '#19213D',
            borderRadius: isSelected ? '8px' : isFocused ? '8px' : '',
            fontSize: '12px',
            lineHeight: '18px',
            cursor: isDisabled ? 'not-allowed' : 'pointer',
            zIndex: 1
          }
        },

        control: (styles) => ({
          ...styles,
          backgroundColor: 'transparent',
          margin: 0,
          marginLeft: 0,
          border: '0px solid white',
          borderColor: 'white',
          fontSize: '12px',
          minHeight: '0px',
          outline: 'none',
          boxShadow: 'none',
          menuPortal: (base) => ({
            ...base,
            zIndex: 999
          })
        }),
        menu: (base) => ({
          ...base,
          padding: '8px 8px',
          maxHeight: 'auto',
          minWidth: '150px',
          overflow: 'auto'
        }),
        placeholder: (style) => ({
          ...style,
          opacity: 70
        }),
        ...customStyles
      }}
      onChange={onChange}
      classNames={{
        indicatorSeparator: () => 'hidden',
        container: () => 'w-full',
        clearIndicator: () => '!p-0'
      }}
      components={{
        ...componentProps,
        DropdownIndicator: hideDropdownIndicator ? () => {} : DropdownIndicator
      }}
      {...otherProps}
    />
  )
}

export default BasicSelectInput
