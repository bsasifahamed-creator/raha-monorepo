import { Search } from '@/components/Icons'
import { debounceWrapper } from '@/helpers/debounce-wrapper'
import { cn } from '@/utils/class-utils'
import React from 'react'

const FilterSearch = ({
  name,
  type = 'search',
  placeholder,
  value,
  onChange,
  className
}) => {
  const handleChange = debounceWrapper((e) => onChange(e))
  return (
    <div className="flex items-center gap-1 w-full">
      <Search width={16} height={16} className={'text-secondary_text'} />
      <input
        name={name}
        type={type}
        id={name}
        className={cn(
          'outline-none w-full bg-transparent placeholder:text-xs placeholder:text-placeholder text-xs',
          className
        )}
        placeholder={placeholder}
        // value={value}
        onChange={handleChange}
      />
    </div>
  )
}

export default FilterSearch
