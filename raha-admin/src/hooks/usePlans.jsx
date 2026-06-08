'use client'

import { useSelector } from 'react-redux'

export const usePlans = () => {
  const plans = useSelector((state) => state?.app?.plans)
  const planOptions = plans?.map((each) => ({
    label: each.name,
    value: each._id
  }))

  return { plans: planOptions }
}
