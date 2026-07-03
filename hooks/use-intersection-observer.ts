import { useState, useEffect, useRef, type RefObject } from "react"

interface UseIntersectionObserverOptions {
  threshold?: number | number[]
  root?: Element | null
  rootMargin?: string
  triggerOnce?: boolean
}

export function useIntersectionObserver<T extends Element>(
  options: UseIntersectionObserverOptions = {},
): [RefObject<T | null>, boolean] {
  const { threshold = 0, root = null, rootMargin = "0px", triggerOnce = false } = options
  const ref = useRef<T | null>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (triggerOnce && entry.isIntersecting) {
          setIsIntersecting(true)
          observer.unobserve(element)
        } else {
          setIsIntersecting(entry.isIntersecting)
        }
      },
      { threshold, root, rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, root, rootMargin, triggerOnce])

  return [ref, isIntersecting]
}
