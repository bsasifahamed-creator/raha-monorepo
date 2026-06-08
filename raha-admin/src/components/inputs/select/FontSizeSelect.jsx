import Select from 'react-select'
import { components } from 'react-select'

import { cn } from '@/utils/class-utils'
import { Chevron } from '@/components/Icons'

const FONT_SIZES = [
  { value: 'clamp(12px, 1vw, 14px)', label: '12' },
  { value: 'clamp(14px, 1.2vw, 16px)', label: '14' },
  { value: 'clamp(16px, 1.5vw, 18px)', label: '16' },
  { value: 'clamp(20px, 2vw, 24px)', label: '20' },
  { value: 'clamp(24px, 2.5vw, 28px)', label: '24' },
  { value: 'clamp(28px, 3vw, 32px)', label: '28' },
  { value: 'clamp(36px, 4vw, 42px)', label: '36' }
]

export default function FontSizeSelect({ value, onChange, className }) {
  const DropdownIndicator = (props) => {
    return (
      <components.DropdownIndicator {...props}>
        <Chevron
          height={12}
          width={12}
          className={'-rotate-90 text-black/70'}
        />
      </components.DropdownIndicator>
    )
  }

  return (
    <Select
      value={FONT_SIZES.find((o) => o.value === value) || FONT_SIZES[2]}
      options={FONT_SIZES}
      onChange={(opt) => onChange?.(opt?.value)}
      isSearchable={false}
      isClearable={false}
      menuPosition='fixed'
      menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
      className={cn('w-[36px]', className)}
      styles={{
        control: (base) => ({
          ...base,
          minHeight: 28,
          height: 28,
          border: 0,
          padding: '4px 0px',
          boxShadow: 'none',
          background: 'transparent',
          cursor: 'pointer',
          gap: '4px'
        }),
        valueContainer: (base) => ({
          ...base,
          padding: '0',
          fontSize: 12
        }),

        dropdownIndicator: (base) => ({
          ...base,
          padding: 0
        }),
        indicatorSeparator: () => ({ display: 'none' }),
        menu: (base) => ({
          ...base,
          minWidth: '50px',
          zIndex: 9999,
          fontSize: 12
        }),
        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
        option: (base, state) => ({
          ...base,
          fontSize: 12,
          padding: '6px 8px',
          backgroundColor: state.isSelected
            ? '#5500bd'
            : state.isFocused
              ? '#EDEDED'
              : 'white',
          color: state.isSelected ? 'white' : '#272727',
          cursor: 'pointer'
        })
      }}
      components={{
        DropdownIndicator: DropdownIndicator
      }}
    />
  )
}
//reduce gap b/w value and Chevron to 4px
