import React from 'react'
import FilterField from './FilterField'
import { cn } from '@/utils/class-utils'

const FilterWrapper = ({
  fields = [],
  filterState = {},
  setFilter = () => {},
  updateSkip = () => {},
  className = ''
}) => {
  const onChange = (name, value) => {
    setFilter((prev) => ({ ...prev, [name]: value }))
    updateSkip(0)
  }

  return (
    <div className={cn('grid grid-cols-12 gap-3', className)}>
      {fields.map((field) => (
        <FilterField
          key={field.name}
          value={filterState?.[field.name]}
          onChange={
            field?.haveCustomOnChange ? field?.customOnChange : onChange
          }
          {...field}
        />
      ))}
    </div>
  )
}

export default FilterWrapper
