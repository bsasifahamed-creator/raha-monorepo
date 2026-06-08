'use client'
import React from 'react'

export default function GetPlanCard({ name }) {
  const getImage = () => {
    switch (name?.toLowerCase()) {
      case 'core':
        return '/images/card/Core.webp'
      case 'pulse':
        return '/images/card/Pulse.webp'
      case 'zenith':
        return '/images/card/Zenith.webp'
    //   default:
    //     return '/images/card/Core.webp'
    }
  }

  return (
    <img
      src={getImage()}
      alt={name || 'plan'}
      className="w-full h-auto object-contain"
    />
  )
}
