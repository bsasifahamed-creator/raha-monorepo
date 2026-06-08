import { useState, useEffect, useRef } from 'react'

// Custom hook to animate numbers
export default function useCountUp(target, inView, duration = 2000, fps = 30) {
  const [count, setCount] = useState(0)
  const prevTargetRef = useRef(0)
  const frameRef = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    if (!inView) return

    const startValue = prevTargetRef.current
    const endValue = Number(target) || 0
    const delta = endValue - startValue

    const step = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp
      const progress = Math.min((timestamp - startRef.current) / duration, 1)

      // Ease-out effect: starts fast, slows down
      const easedProgress = 1 - Math.pow(1 - progress, 3)

      // const newValue = Math.floor(easedProgress * target)
      const newValue = startValue + delta * easedProgress

      // setCount((prev) => (prev !== newValue ? newValue : prev))
      setCount(Math.round(newValue))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step)
      } else {
        prevTargetRef.current = endValue
        startRef.current = null
      }
    }

    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(step)

    return () => cancelAnimationFrame(frameRef.current)
  }, [target, inView, duration, fps])

  return count
}
