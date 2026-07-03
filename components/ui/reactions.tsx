"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface Reaction {
  emoji: string
  label: string
  count: number
  active?: boolean
}

interface ReactionsProps {
  reactions: Reaction[]
  onReact: (label: string) => void
  size?: "sm" | "md"
  className?: string
}

const sizeMap = {
  sm: "text-lg gap-1",
  md: "text-2xl gap-1.5",
}

const badgeSizeMap = {
  sm: "text-xs",
  md: "text-sm",
}

const Reactions = React.forwardRef<HTMLDivElement, ReactionsProps>(
  ({ reactions, onReact, size = "sm", className }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center", sizeMap[size], className)}>
        {reactions.map((reaction, i) => (
          <motion.button
            key={reaction.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 15 }}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onReact(reaction.label)}
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 transition-colors",
              reaction.active
                ? "bg-primary/10 text-primary"
                : "bg-muted text-muted-foreground hover:bg-muted/80",
            )}
          >
            <span className="leading-none">{reaction.emoji}</span>
            {reaction.count > 0 && (
              <span className={cn("font-medium tabular-nums leading-none", badgeSizeMap[size])}>
                {reaction.count}
              </span>
            )}
          </motion.button>
        ))}
      </div>
    )
  },
)
Reactions.displayName = "Reactions"

export { Reactions }
export type { Reaction, ReactionsProps }
