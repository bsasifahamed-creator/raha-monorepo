import React, { useState } from 'react'
import { cn } from '@/utils/class-utils'
import CategoryChip from '../chip-group/CategoryChip'
import { Loader, Search } from '../Icons'
import FilterWrapper from '../filter/FilterWrapper'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

const MultiSelect = ({
  value = [],
  onChange = () => {},
  dataLoading,
  items = [],
  title,
  placeholder = title,
  setErrors,
  clearErrors
}) => {
  const [searchText, setSearchText] = useState('')
  const toggleSelect = (id) => {
    const newSelected = value.includes(id)
      ? value.filter((item) => item !== id)
      : [...value, id]

    onChange(newSelected, id)
    if (setErrors && clearErrors) {
      if (newSelected && newSelected.length === 0) {
        setErrors('category', { message: 'Categories are Required' })
      } else {
        clearErrors('category')
      }
    }
  }

  const filteredItems = searchText
    ? items.filter((item) =>
        item?.label?.toLowerCase().includes(searchText.toLowerCase())
      )
    : items

  const FILTER_FIELDS = [
    {
      type: FILTER_FIELD_TYPES.SEARCH,
      name: 'search',
      placeholder: 'Search Categories...',
      colSpan: 12,
      wrapperClassName:
        'bg-[#F2F2F2]  w-full rounded-[6px] border border-[#F0F2F5] md:col-span-12 pt-0 px-[7px]',
      haveCustomOnChange: true,
      customOnChange: (name, value) => {
        setSearchText(value)
      }
    }
  ]

  return (
    <>
      <div className='border-neutral300 flex flex-col gap-4 rounded-lg bg-white p-3 shadow-[0px_1px_3px_rgba(25,33,61,0.1)]'>
        <div className='flex flex-col space-y-2'>
          <div className='border-b border-[#E7E7E7] pb-2 text-xs font-medium text-[#666F8D]'>
            {title}
          </div>
          <FilterWrapper className='w-full' fields={FILTER_FIELDS} />
        </div>

        <div className='flex w-full flex-wrap gap-1'>
          {dataLoading ? (
            <Loader />
          ) : filteredItems?.length > 0 ? (
            filteredItems.map((item) => (
              <CategoryChip
                key={item.value}
                onClick={() => toggleSelect(item.value, item)}
                text={item.label}
                className={cn(
                  value.includes(item.value)
                    ? 'border-primary100 text-secondary_text border bg-[#F4F1F1]'
                    : 'text-secondary_text border border-[#F3F3F3]',
                  'cursor-pointer'
                )}
              />
            ))
          ) : (
            <div className='text-xs text-[#666F8D]'>No Items Found</div>
          )}
        </div>
      </div>
    </>
  )
}

export default MultiSelect
