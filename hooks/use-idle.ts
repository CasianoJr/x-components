import { useState, useEffect, useRef } from "react"

interface UseIdleOptions {
  timeout?: number
  events?: string[]
}

const defaultEvents = [
  "mousemove",
  "mousedown",
  "keydown",
  "keyup",
  "touchstart",
  "touchmove",
  "wheel",
  "scroll",
  "click",
  "focus",
]

export function useIdle({ timeout = 300000, events = defaultEvents }: UseIdleOptions = {}) {
  const [isIdle, setIsIdle] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const resetTimer = () => {
      setIsIdle(false)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setIsIdle(true), timeout)
    }

    resetTimer()

    events.forEach((event) => window.addEventListener(event, resetTimer))

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      events.forEach((event) => window.removeEventListener(event, resetTimer))
    }
  }, [timeout, events])

  return isIdle
}
