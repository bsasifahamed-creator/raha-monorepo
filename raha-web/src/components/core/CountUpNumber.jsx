'use client'

import { useRef, useState, useEffect } from 'react'
import useCountUp from '@/hooks/useCountUp'

export default function CountUpNumber({
  value = 0,
  duration = 2000,
  suffix = '',
  prefix = '',
  className = ''
}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const count = useCountUp(value, inView, duration)

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
