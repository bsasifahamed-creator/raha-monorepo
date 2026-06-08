import { useEffect, useState } from "react"

/**
 * this hook can be used for detecting weather an element goes invisible on viewport on scroll
 * @param elementRef @type React.Ref - element ref which is to be checked for visibility
 * @param callbackToExecute @type () => {} - callback which will recieve intersection event Object
 * @param options - IntersectionObserver options
 */

export const useIntersectionObserver = ({
  elementRef = null,
  callbackToExecute = () => {},
  options = {},
  dependencies = []
}) => {
  const [isVisibleOnViewPort, setIsVisibleOnViewPort] = useState(false)
  useEffect(() => {
    if (elementRef.current) {
      const observer = new IntersectionObserver(
        (entities) => {
          const target = entities[0]
          setIsVisibleOnViewPort(target.isIntersecting)
          callbackToExecute(target)
        },
        {
          root: null,
          rootMargin: "0px 0px 0px 0px",
          threshold: 0.0,
          ...options
        }
      )
      observer.observe(elementRef.current)
      return () => {
        observer.disconnect()
      }
    }
  }, [elementRef, callbackToExecute, options, ...dependencies])
  return [isVisibleOnViewPort]
}
