"use client"

import * as React from "react"
import { useMotionValue, animate, useInView, useMotionValueEvent } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedCounterProps {
  from?: number
  to: number
  duration?: number
  delay?: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
}

const AnimatedCounter = React.forwardRef<HTMLDivElement, AnimatedCounterProps>(
  (
    { from = 0, to, duration = 2, delay = 0, decimals = 0, prefix = "", suffix = "", className },
    ref,
  ) => {
    const motionValue = useMotionValue(from)
    const inViewRef = React.useRef<HTMLDivElement>(null)
    const isInView = useInView(inViewRef, { once: true, margin: "-50px" })
    const [displayValue, setDisplayValue] = React.useState(from.toFixed(decimals))

    useMotionValueEvent(motionValue, "change", (latest) => {
      setDisplayValue(latest.toFixed(decimals))
    })

    React.useEffect(() => {
      if (!isInView) return

      let controls: ReturnType<typeof animate> | undefined
      const timer = setTimeout(() => {
        controls = animate(motionValue, to, { duration, ease: "easeOut" })
      }, delay * 1000)

      return () => {
        clearTimeout(timer)
        controls?.stop()
      }
    }, [isInView, to, delay, duration, motionValue])

    return (
      <div ref={inViewRef} className={cn("tabular-nums", className)}>
        {prefix}
        <span ref={ref}>{displayValue}</span>
        {suffix}
      </div>
    )
  },
)
AnimatedCounter.displayName = "AnimatedCounter"

export { AnimatedCounter }
