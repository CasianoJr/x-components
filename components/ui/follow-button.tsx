"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface FollowButtonProps {
  following?: boolean
  onToggle: () => void
  label?: string
  followingLabel?: string
  size?: "sm" | "md"
  className?: string
}

const buttonSizeMap = {
  sm: "sm" as const,
  md: "default" as const,
}

const FollowButton = React.forwardRef<HTMLButtonElement, FollowButtonProps>(
  (
    {
      following = false,
      onToggle,
      label = "Follow",
      followingLabel = "Following",
      size = "sm",
      className,
    },
    ref,
  ) => {
    const [hover, setHover] = React.useState(false)

    return (
      <motion.div
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <Button
          ref={ref}
          variant={following ? "outline" : "default"}
          size={buttonSizeMap[size]}
          className={cn(
            "min-w-[100px] transition-all",
            following && hover && "border-destructive text-destructive hover:bg-destructive/10",
            className,
          )}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          onClick={onToggle}
        >
          <motion.span
            key={following && hover ? "unfollow" : following ? "following" : "follow"}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
          >
            {following && hover ? "Unfollow" : following ? followingLabel : label}
          </motion.span>
        </Button>
      </motion.div>
    )
  },
)
FollowButton.displayName = "FollowButton"

export { FollowButton }
export type { FollowButtonProps }
