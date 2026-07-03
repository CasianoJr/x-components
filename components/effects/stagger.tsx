"use client"

import * as React from "react"
import { motion } from "framer-motion"

interface StaggerProps {
  children: React.ReactNode
  staggerDelay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  className?: string
}

const directionOffset = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 24 },
  right: { x: -24 },
  none: {},
}

const Stagger = React.forwardRef<HTMLDivElement, StaggerProps>(
  ({ children, staggerDelay = 0.08, direction = "up", className }, ref) => {
    return (
      <div ref={ref} className={className}>
        {React.Children.map(children, (child, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, ...directionOffset[direction] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: i * staggerDelay, ease: "easeOut" }}
          >
            {child}
          </motion.div>
        ))}
      </div>
    )
  },
)
Stagger.displayName = "Stagger"

export { Stagger }
