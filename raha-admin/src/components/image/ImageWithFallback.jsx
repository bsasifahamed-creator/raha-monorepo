'use client'

import Image from 'next/image'
import { useState } from 'react'

const ImageWithFallback = ({
  src = '',
  height,
  isUserFallback = false,
  width,
  alt = '',
  className = '',
  baseUrl = process.env.NEXT_PUBLIC_IMAGE_URL,
  fallback = '/images/FallbackImage.png',
  ...props
}) => {
  const [isError, setIsError] = useState(false)
  const imageBaseUrl = src.startsWith('blob') ? '' : baseUrl

  return (
    <Image
      src={
        isError
          ? isUserFallback
            ? `/images/User-116.png`
            : fallback
          : imageBaseUrl + src
      }
      height={height}
      width={width}
      alt={alt}
      className={className}
      onError={(e) => setIsError(true)}
      {...props}
    />
  )
}

export default ImageWithFallback
