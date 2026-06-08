'use client'

import React, { useEffect, useState } from 'react'

import { cn } from '@/utils/class-utils'
import FilterWrapper from '@/components/filter/FilterWrapper'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function Sidebar({
  categoryOptions,
  onSelectedCategory,
  onSearchChange,
  className
}) {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState({
    search: ''
  })

  const FILTER_FIELDS = [
    {
      type: FILTER_FIELD_TYPES.SEARCH,
      name: 'search',
      label: 'Search Categories',
      placeholder: 'Search here',
      colSpan: 12
    }
  ]

  useEffect(() => {
    if (categoryOptions?.length) {
      setSelected(0)
      onSelectedCategory(categoryOptions?.[0])
    }
  }, [categoryOptions])

  
  useEffect(() => {
    if (onSearchChange) {
      onSearchChange(filter.search)
    }
  }, [filter.search])

  return (
    <div
      className={cn(
        'flex w-[230px] flex-col rounded-[16px] border border-[#EEE0FE] bg-[#F7F0FF] p-[12px] shadow',
        className
      )}
    >
      <div className='mb-[22px] w-full'>
        <FilterWrapper
          fields={FILTER_FIELDS}
          filterState={filter}
          setFilter={setFilter}
          className='grid grid-cols-1'
        />
      </div>

      {categoryOptions?.map((data, index) => (
        <div
          key={data.value}
          onClick={() => {
            setSelected(index)
            onSelectedCategory?.(data)
          }}
          className={cn(
            'cursor-pointer rounded-[8px] pt-[12px] pb-[12px] pl-[16px] transition-colors duration-200',
            selected === index ? 'bg-primary' : 'bg-[#F7F0FF]'
          )}
        >
          <p
            className={cn(
              'text-sm',
              selected === index ? 'text-white' : 'text-[#2A0059]'
            )}
          >
            {data.label}
          </p>
        </div>
      ))}
    </div>
  )
}
