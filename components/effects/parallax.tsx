"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion, useScroll, useTransform } from "framer-motion"

interface ParallaxProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

const Parallax = React.forwardRef<HTMLDivElement, ParallaxProps>(
  ({ children, speed = 0.5, className }, ref) => {
    const wrapperRef = React.useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
      target: wrapperRef,
      offset: ["start end", "end start"],
    })
    const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100])

    return (
      <div ref={wrapperRef} className={cn("overflow-hidden", className)}>
        <motion.div ref={ref} style={{ y, willChange: "transform" }}>
          {children}
        </motion.div>
      </div>
    )
  },
)
Parallax.displayName = "Parallax"

export { Parallax }
