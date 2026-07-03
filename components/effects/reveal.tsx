"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface RevealProps {
  children: React.ReactNode
  direction?: "left" | "right" | "up" | "down"
  width?: "full" | "auto"
  duration?: number
  delay?: number
  className?: string
}

const clipPaths = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  up: "inset(100% 0 0 0)",
  down: "inset(0 0 100% 0)",
}

const clipPathsEnd = {
  left: "inset(0 0% 0 0)",
  right: "inset(0 0 0 0%)",
  up: "inset(0% 0 0 0)",
  down: "inset(0 0 0% 0)",
}

const Reveal = React.forwardRef<HTMLDivElement, RevealProps>(
  ({ children, direction = "up", width = "full", duration = 0.6, delay = 0, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ clipPath: clipPaths[direction] }}
        whileInView={{ clipPath: clipPathsEnd[direction] }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration, delay, ease: "easeOut" }}
        className={cn(width === "full" ? "w-full" : "w-auto", className)}
      >
        {children}
      </motion.div>
    )
  },
)
Reveal.displayName = "Reveal"

export { Reveal }
