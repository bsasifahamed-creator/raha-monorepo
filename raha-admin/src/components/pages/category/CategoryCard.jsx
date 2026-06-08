import React from 'react'
import InfoField from '@/components/infoField/InfoField'
import ImageWithFallback from '@/components/image/ImageWithFallback'

const CategoryCard = ({ data }) => {
  const { refNo, name, image } = data

  return (
    <div className="flex flex-col gap-4 bg-white  rounded-3xl p-4 w-full ">  
      <div className="flex items-center gap-3">
          <ImageWithFallback
            src={image}
            height={50}
            width={50}
            alt="Image"
            className="h-[116px] w-[116px] object-cover rounded-[18px]"
          />

        <div>
          <p className="text-[24px] font-medium text-primary">{name}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 border border-[#EBEBEB] rounded-[12px] w-full bg-[#F5F5F5] p-3">
        <InfoField label="Category ID" value={refNo} />
      </div>
    </div>
  )
}

export default CategoryCard
