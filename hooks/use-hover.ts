import { useState, useRef, useEffect, type RefObject } from "react"

export function useHover<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const onMouseEnter = () => setIsHovered(true)
    const onMouseLeave = () => setIsHovered(false)

    element.addEventListener("mouseenter", onMouseEnter)
    element.addEventListener("mouseleave", onMouseLeave)

    return () => {
      element.removeEventListener("mouseenter", onMouseEnter)
      element.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [])

  return [ref, isHovered]
}
