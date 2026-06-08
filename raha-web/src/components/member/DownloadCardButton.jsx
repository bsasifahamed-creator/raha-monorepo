'use client'

import { useState } from 'react'
import MainButton from '../core/MainButton'

/**
 * A client component that provides a download button for the digital card.
 * 
 * @param {Object} props
 * @param {string} props.imageUrl - The URL of the digital card image to download.
 * @param {boolean} props.disabled - Whether the button is disabled.
 */
export default function DownloadCardButton({
  imageUrl,
  disabled,
  children,
  className = 'h-12',
  ...props
}) {
  const [isDownloading, setIsDownloading] = useState(false)

  const isButtonDisabled = disabled || !imageUrl

  const handleDownload = async () => {
    if (!imageUrl) return

    setIsDownloading(true)
    try {
      const fullImageUrl = imageUrl.startsWith('http')
        ? imageUrl
        : `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}${imageUrl}`

      const response = await fetch(
        `/api/download?url=${encodeURIComponent(fullImageUrl)}`
      )
      if (!response.ok) throw new Error('Download failed')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'raha-digital-card.png'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error downloading image:', error)
      // Fallback: try direct opening if proxy fails
      window.open(imageUrl, '_blank')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <MainButton
      className={className}
      onClick={handleDownload}
      isLoading={isDownloading}
      disabled={isButtonDisabled}
      Icon={() => (
        <svg
          width='22'
          height='22'
          viewBox='0 0 22 22'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M19.25 19.25H2.75M5.5 10.0833L11 15.5833L16.5 10.0833M11 15.5833V2.75'
            stroke='white'
            strokeWidth='1.33333'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      )}
      {...props}
    >
      {children}
    </MainButton>
  )
}
