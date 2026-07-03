"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface WishlistButtonProps extends Omit<ButtonProps, "children" | "size"> {
  active?: boolean
  size?: "sm" | "md" | "lg"
}

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
}

const iconSizeMap = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
}

const WishlistButton = React.forwardRef<HTMLButtonElement, WishlistButtonProps>(
  ({ active = false, onClick, size = "md", disabled = false, className, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        variant="ghost"
        size="icon"
        disabled={disabled}
        onClick={onClick}
        className={cn(sizeMap[size], className)}
        {...props}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active ? "filled" : "outline"}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Heart
              className={cn(
                iconSizeMap[size],
                active ? "fill-red-500 text-red-500" : "text-muted-foreground",
              )}
            />
          </motion.div>
        </AnimatePresence>
      </Button>
    )
  },
)
WishlistButton.displayName = "WishlistButton"

export { WishlistButton }
export type { WishlistButtonProps }
