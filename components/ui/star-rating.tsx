"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface StarRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value: number
  max?: number
  size?: "sm" | "md" | "lg"
  interactive?: boolean
  onChange?: (value: number) => void
}

const StarRating = React.forwardRef<HTMLDivElement, StarRatingProps>(
  ({ value, max = 5, size = "md", interactive, onChange, className }, ref) => {
    const [hovered, setHovered] = React.useState<number | null>(null)
    const display = hovered ?? value

    return (
      <div ref={ref} className={cn("inline-flex items-center gap-0.5", className)}>
        {Array.from({ length: max }).map((_, i) => {
          const filled = i < display
          const half = !filled && i < display + 0.5 && value % 1 >= 0.25
          return (
            <button
              key={i}
              type="button"
              disabled={!interactive}
              onMouseEnter={() => interactive && setHovered(i + 1)}
              onMouseLeave={() => interactive && setHovered(null)}
              onClick={() => interactive && onChange?.(i + 1)}
              className={cn(
                "transition-colors",
                interactive && "cursor-pointer hover:scale-110",
                !interactive && "cursor-default",
              )}
            >
              <svg
                width={size === "sm" ? 14 : size === "md" ? 18 : 24}
                height={size === "sm" ? 14 : size === "md" ? 18 : 24}
                fill={filled || half ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
                className={filled || half ? "text-amber-400" : "text-muted"}
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </button>
          )
        })}
      </div>
    )
  },
)
StarRating.displayName = "StarRating"

export { StarRating }
