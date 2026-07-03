import * as React from "react"
import { cn } from "@/lib/utils"
import { Star } from "lucide-react"

interface RatingProps {
  value?: number
  onChange?: (value: number) => void
  max?: number
  size?: number
  readOnly?: boolean
  className?: string
}

const Rating = React.forwardRef<HTMLDivElement, RatingProps>(
  ({ value = 0, onChange, max = 5, size = 20, readOnly = false, className }, ref) => {
    const [hover, setHover] = React.useState(0)

    return (
      <div
        ref={ref}
        className={cn("inline-flex items-center gap-0.5", className)}
        role={readOnly ? "img" : "radiogroup"}
        aria-label={`Rating: ${value} out of ${max}`}
      >
        {Array.from({ length: max }, (_, i) => {
          const starValue = i + 1
          const filled = starValue <= (hover || value)
          return (
            <button
              key={i}
              type="button"
              disabled={readOnly}
              onClick={() => onChange?.(starValue)}
              onMouseEnter={() => !readOnly && setHover(starValue)}
              onMouseLeave={() => !readOnly && setHover(0)}
              className={cn(
                "transition-colors",
                readOnly ? "cursor-default" : "cursor-pointer",
              )}
              aria-label={`${starValue} star${starValue > 1 ? "s" : ""}`}
            >
              <Star
                size={size}
                className={cn(
                  filled
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-none text-muted-foreground",
                  "transition-all",
                )}
              />
            </button>
          )
        })}
      </div>
    )
  },
)
Rating.displayName = "Rating"

export { Rating }
