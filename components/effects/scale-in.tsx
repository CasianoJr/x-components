"use client"

import * as React from "react"
import { motion } from "framer-motion"

interface ScaleInProps {
  children: React.ReactNode
  initialScale?: number
  duration?: number
  delay?: number
  className?: string
}

const ScaleIn = React.forwardRef<HTMLDivElement, ScaleInProps>(
  ({ children, initialScale = 0.8, duration = 0.4, delay = 0, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: initialScale }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration, delay, ease: "easeOut" }}
        className={className}
      >
        {children}
      </motion.div>
    )
  },
)
ScaleIn.displayName = "ScaleIn"

export { ScaleIn }
