"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedCheckmarkProps {
  size?: number
  color?: string
  duration?: number
  className?: string
}

const checkPath = "M3 12.5l5 5L21 5"

const AnimatedCheckmark = React.forwardRef<HTMLDivElement, AnimatedCheckmarkProps>(
  ({ size = 48, color = "currentColor", duration = 0.5, className }, ref) => {
    return (
      <div ref={ref} className={cn("inline-flex items-center justify-center", className)}>
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d={checkPath}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration, ease: "easeOut" }}
          />
        </svg>
      </div>
    )
  },
)
AnimatedCheckmark.displayName = "AnimatedCheckmark"

export { AnimatedCheckmark }
