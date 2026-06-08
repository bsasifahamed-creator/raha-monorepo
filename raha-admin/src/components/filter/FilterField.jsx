import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import React from 'react'
import FilterText from './fields/FilterText'
import { cn } from '@/utils/class-utils'
import FilterDate from './fields/FilterDate'
import dynamic from 'next/dynamic'
import FilterSearch from './fields/FilterSearch'
const FilterSelect = dynamic(() => import('./fields/FilterSelect'), {
  ssr: false
})

const FilterField = ({
  name,
  type,
  label,
  AppendIcon,
  PrependIcon,
  wrapperClassName,
  colSpan = 12,
  value,
  isHidden = false,
  onChange = () => {},
  // placeholder,
  ...props
}) => {
  if (isHidden) return null
  const handleChange = (v) => onChange(name, v)
  const COLUMN_SPANS = {
    3: 'col-span-12 md:col-span-6  xl:col-span-4'
  }
  return (
    <div
      className={cn(
        'flex flex-col min-h-[50px] pt-1.5 px-3 bg-white border border-[#E1E1E1] rounded-lg shadow-card col-span-6 md:col-span-3 xl:col-span-2',
        COLUMN_SPANS[colSpan],
        wrapperClassName
      )}
    >
      {label && (
        <label
          htmlFor={name}
          className="text-[10px] font-medium text-primary_text"
        >
          {label}
        </label>
      )}
      <div className="flex gap-1 items-center grow">
        {PrependIcon && (
          <PrependIcon height={16} width={16} className="text-secondary_text" />
        )}

        {type === FILTER_FIELD_TYPES.DATE_RANGE ? (
          <FilterDate
            onChange={handleChange}
            name={name}
            value={value}
            {...props}
          />
        ) : type === FILTER_FIELD_TYPES.SELECT ? (
          <FilterSelect onChange={handleChange} name={name} {...props} />
        ) : type === FILTER_FIELD_TYPES.SEARCH ? (
          <FilterSearch
            name={name}
            onChange={(e) => handleChange(e.target.value, e)}
            // placeholder={placeholder}
            value={value}
            // className={'min-w-[310px]'}
            {...props}
          />
        ) : (
          <FilterText
            onChange={handleChange}
            name={name}
            type={type}
            {...props}
          />
        )}

        {AppendIcon && (
          <AppendIcon
            height={16}
            width={16}
            className="text-secondary_text shrink-0"
          />
        )}
      </div>
    </div>
  )
}

export default FilterField
