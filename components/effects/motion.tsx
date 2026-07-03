"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type MotionTag = keyof HTMLElementTagNameMap

interface MotionProps {
  children: React.ReactNode
  as?: MotionTag
  initial?: object
  animate?: object
  whileHover?: object
  whileTap?: object
  whileInView?: object
  viewport?: object
  transition?: object
  className?: string
}

const Motion = React.forwardRef<HTMLDivElement, MotionProps>(
  (
    {
      children,
      as = "div",
      initial = { opacity: 0, y: 20 },
      animate = { opacity: 1, y: 0 },
      whileHover,
      whileTap,
      whileInView,
      viewport = { once: true, margin: "-50px" },
      transition,
      className,
    },
    ref,
  ) => {
    const Component = motion[as as keyof typeof motion] as React.ComponentType<
      React.PropsWithChildren<{
        ref: React.Ref<HTMLDivElement>
        initial?: object
        animate?: object
        whileHover?: object
        whileTap?: object
        whileInView?: object
        viewport?: object
        transition?: object
        className?: string
      }>
    >

    return (
      <Component
        ref={ref}
        initial={initial}
        animate={animate}
        whileHover={whileHover}
        whileTap={whileTap}
        whileInView={whileInView}
        viewport={viewport}
        transition={transition}
        className={cn(className)}
      >
        {children}
      </Component>
    )
  },
)
Motion.displayName = "Motion"

export { Motion }
