'use client'
import React from 'react'
import Card from '@/components/card/Card'
import { useProfileGETFetch } from '@/hooks/useFetch'
import partner from '@/api/partner'
import { useParams } from 'next/navigation'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import ImageWithFallback from '@/components/image/ImageWithFallback'
import PageLoader from '@/components/loaders/PageLoader'

export default function Partners({ selectedCategory }) {
  const {id}=useParams()
  const [loading, list]=useProfileGETFetch({
    endpointURL:partner.list,
    requestBody:{
        planId:id,
        categoryId:selectedCategory.value
    },
    formatResponseCallback:({data})=>data,
    refetchFlags:[selectedCategory.value]
  })
 
  return (
    <PageLoader isLoading={loading}>
      <NoDataWrapper message='No data found' isEmpty={list?.length === 0} />
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[8px] mt-[18px]">
      {!loading &&(list.map((item, index) => (
        <Card className={'w-[194px]'} key={index}>
          <Card.Body className="flex flex-col">
            <ImageWithFallback
              src={item.image}
              alt={item.name}
              width={170}
              height={113}
              className="w-[170px] h-[113px] rounded-[8px] mb-3"
            />
            <p className="text-[14px] font-semibold text-primary_text">
              {item.name}
            </p>
            <p className="text-xs text-secondary_text">{item.address}</p>
          </Card.Body>
        </Card>
      )))}
    </div>
   </PageLoader>
  )
}
