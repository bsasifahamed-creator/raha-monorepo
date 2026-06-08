'use client'

import { useSelector } from 'react-redux'

export const usePlans = () => {
  const plans = useSelector((state) => state?.app?.plans)

  return { plans }
}
