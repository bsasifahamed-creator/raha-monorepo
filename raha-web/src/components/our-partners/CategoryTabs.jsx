'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

import { cn } from '@/lib/utils'
import InputField from '../core/InputField'
import FadeUpSection from '../core/FadeUpAnimation'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'

export default function CategoryTabs({ categories, activeCategory = 'all' }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentSearch = searchParams.get('search') || ''

  const [searchText, setSearchText] = useState(currentSearch)

  const updateQuery = (search) => {
    const params = new URLSearchParams()
    if (search.trim() !== '') params.set('search', search)
    const qs = params.toString()
    router.replace(qs ? `/our-partners?${qs}` : '/our-partners', {
      scroll: false
    })
  }

  useEffect(() => {
    const handler = setTimeout(() => {
      updateQuery(searchText)
    }, 300)

    return () => clearTimeout(handler)
  }, [searchText])

  const handleTabChange = (value) => {
    if (value === 'all') router.replace('/our-partners', { scroll: false })
    else router.replace(`/our-partners?category=${value}`, { scroll: false })
  }

  const allCategories = [{ name: 'All', slug: 'all' }, ...categories]

  return (
    <div className='container'>
      <InputField
        placeholder='Search by name'
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        className='mb-8 w-full md:w-8/12 lg:w-7/12 xl:w-4/12'
      />

      <Tabs
        value={activeCategory}
        onValueChange={handleTabChange}
        className='flex flex-col items-start md:gap-4 lg:gap-6'
      >
        {/* Tab List */}
        <FadeUpSection className='w-full'>
          <TabsList className='transparent-scrollbar h-auto w-full items-center justify-start gap-3 overflow-auto bg-transparent'>
            {allCategories.map((category) => (
              <TabsTrigger
                key={category.slug}
                value={category.slug}
                className={cn(
                  'font-cygre-semibold grow-0 cursor-pointer rounded-md border border-white/15 bg-[#ffffff0e] px-6 pt-3 pb-2.5 text-base leading-[1.2] text-white/80 backdrop-blur-2xl transition-all duration-300 hover:bg-white/20 xl:text-lg 2xl:text-xl',
                  "data-[state=active]:border data-[state=active]:border-white/40 data-[state=active]:bg-transparent data-[state=active]:bg-[url('/assets/images/btn-noise.png'),linear-gradient(to_left,#AF5BBC,#543B95)] data-[state=active]:bg-cover data-[state=active]:bg-center data-[state=active]:text-white data-[state=active]:bg-blend-soft-light data-[state=active]:shadow-[inset_-4px_-4px_12px_rgba(0,0,0,0.3),inset_8px_4px_8px_rgba(255,255,255,0.25)]"
                )}
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </FadeUpSection>
      </Tabs>
    </div>
  )
}
