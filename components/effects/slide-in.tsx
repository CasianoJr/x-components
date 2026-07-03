"use client"

import * as React from "react"
import { motion } from "framer-motion"

interface SlideInProps {
  children: React.ReactNode
  direction?: "left" | "right" | "up" | "down"
  duration?: number
  delay?: number
  className?: string
}

const directionOffset = {
  left: { x: -60 },
  right: { x: 60 },
  up: { y: 60 },
  down: { y: -60 },
}

const SlideIn = React.forwardRef<HTMLDivElement, SlideInProps>(
  ({ children, direction = "left", duration = 0.4, delay = 0, className }, ref) => {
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
SlideIn.displayName = "SlideIn"

export { SlideIn }
