"use client"

import * as React from "react"
import { motion } from "framer-motion"

interface FadeInProps {
  children: React.ReactNode
  direction?: "up" | "down" | "left" | "right" | "none"
  duration?: number
  delay?: number
  className?: string
}

const directionOffset = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 24 },
  right: { x: -24 },
  none: {},
}

const FadeIn = React.forwardRef<HTMLDivElement, FadeInProps>(
  ({ children, direction = "up", duration = 0.4, delay = 0, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, ...directionOffset[direction] }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    )
  },
)
FadeIn.displayName = "FadeIn"

export { FadeIn }
