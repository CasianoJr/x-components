import { useEffect, useRef } from "react"

export function useRaf(callback: (deltaTime: number) => void, active = true) {
  const savedCallback = useRef(callback)
  const prevTimeRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    savedCallback.current = callback
  }, [callback])

  useEffect(() => {
    if (!active) return

    let animationFrameId: number

    const tick = (timestamp: number) => {
      if (prevTimeRef.current !== undefined) {
        const deltaTime = timestamp - prevTimeRef.current
        savedCallback.current(deltaTime)
      }
      prevTimeRef.current = timestamp
      animationFrameId = requestAnimationFrame(tick)
    }

    animationFrameId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationFrameId)
      prevTimeRef.current = undefined
    }
  }, [active])
}
