'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

import { Select } from '../ui/select'
import InputField from '../core/InputField'

export default function PartnerSearchFilter({ categories = [] }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentSearch = searchParams.get('search') || ''
  const currentCategory = searchParams.get('category') || 'all'

  const [searchText, setSearchText] = useState(currentSearch)
  const [selectedCategory, setSelectedCategory] = useState(currentCategory)

  // Update URL query without reload
  const updateQuery = (newSearch, newCategory) => {
    const params = new URLSearchParams()
    if (newSearch) params.set('search', newSearch)
    if (newCategory && newCategory !== 'all')
      params.set('category', newCategory)

    const queryString = params.toString()
      ? `/dashboard/member?${params.toString()}`
      : '/dashboard/member'

    router.replace(queryString, { scroll: false })
  }

  useEffect(() => {
    const handler = setTimeout(() => {
      updateQuery(searchText, selectedCategory)
    }, 300) // 300ms debounce delay

    return () => clearTimeout(handler)
  }, [searchText, selectedCategory])

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearchText(value)
  }

  const handleCategoryChange = (value) => {
    setSelectedCategory(value)
  }

  const allCategories = [{ name: 'All Categories', slug: 'all' }, ...categories]

  return (
    <div className='col-span-12 lg:col-span-7'>
      <div className='flex w-full gap-2'>
        <InputField
          placeholder='Search by name'
          value={searchText}
          onChange={handleSearchChange}
          className='w-7/12 bg-[#423D3C]'
        />

        <Select value={selectedCategory} onValueChange={handleCategoryChange}>
          <Select.Trigger className='!h-auto w-5/12 text-sm lg:text-lg'>
            <Select.Value placeholder='Filter' />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              {allCategories.map((category, index) => (
                <Select.Item
                  key={index}
                  value={category.slug}
                  className='text-sm lg:text-lg'
                >
                  {category.name}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select>
      </div>
    </div>
  )
}
