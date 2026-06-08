import React from 'react'
import ImageWithFallback from '../image/ImageWithFallback'
import { cn } from '@/utils/class-utils'
import TextWithCopy from '../common/TextWithCopy'

const UserProfile = ({
  image,
  name,
  phone,
  email,
  imageClassName,
  hideImage = false,
  imageAttributes,
  nameClassName,
  imgHeight = 32,
  imgWidth = 32
}) => {
  return (
    <div className="flex gap-2 items-center">
      {!hideImage && (
        <ImageWithFallback
          isUserFallback
          height={imgHeight}
          width={imgWidth}
          alt="user"
          src={image}
          className={cn(
            'object-cover rounded-full w-8 aspect-square',
            imageClassName
          )}
        />
      )}

      <div className="flex flex-col gap-0.5">
        {name && (
          <div
            className={cn(
              'font-medium text-xs text-third_text ',
              nameClassName
            )}
          >
            {name}
          </div>
        )}
        {phone && (
          <TextWithCopy
            href={`tel:${phone}`}
            className="text-[10px] text-secondary_text hover:text-primary_text"
            isLink={false}
            text={phone}
          />
        )}
        {email && (
          // <a
          //   href={`mailto:${phone}`}
          //   className="text-[10px] text-secondary_text group-hover:text-primary hover:text-primary"
          // >
          //   {email}
          // </a>
          <TextWithCopy
            href={`tel:${email}`}
            className="text-[10px] text-secondary_text group-hover:text-primary hover:text-primary"
            isLink={true}
            text={phone}
          />
        )}
      </div>
    </div>
  )
}

export default UserProfile
