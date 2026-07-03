import { useEffect, useRef } from "react"

export function useLockedBody(locked: boolean) {
  const originalRef = useRef<{
    overflow: string
    paddingRight: string
  } | null>(null)

  useEffect(() => {
    if (locked) {
      const originalOverflow = document.body.style.overflow
      const originalPaddingRight = document.body.style.paddingRight
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

      originalRef.current = { overflow: originalOverflow, paddingRight: originalPaddingRight }

      document.body.style.overflow = "hidden"
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`
      }
    } else {
      if (originalRef.current) {
        document.body.style.overflow = originalRef.current.overflow
        document.body.style.paddingRight = originalRef.current.paddingRight
        originalRef.current = null
      }
    }

    return () => {
      if (originalRef.current) {
        document.body.style.overflow = originalRef.current.overflow
        document.body.style.paddingRight = originalRef.current.paddingRight
      }
    }
  }, [locked])
}
