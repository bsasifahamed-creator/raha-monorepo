'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const ImageWithFallback = ({
  src = '',
  height,
  isUserFallback = false,
  width,
  alt = '',
  className = '',
  baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL,
  fallback = '/assets/dynamic/images/partner-img-1.webp',
  ...props
}) => {
  const [isError, setIsError] = useState(false)
  const imageBaseUrl = src.startsWith('blob') ? '' : baseUrl

  useEffect(() => {
    setIsError(false)
  }, [src, baseUrl])

  return (
    <Image
      src={
        isError
          ? isUserFallback
            ? `/image/fallback/userFallback.png`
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
