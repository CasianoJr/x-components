import * as React from "react"
import { cn } from "@/lib/utils"

interface PriceProps extends React.HTMLAttributes<HTMLSpanElement> {
  amount: number
  currency?: string
  size?: "sm" | "md" | "lg"
  strikeThrough?: boolean
}

const Price = React.forwardRef<HTMLSpanElement, PriceProps>(
  ({ amount, currency = "$", size = "md", strikeThrough, className }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "font-semibold tabular-nums",
          size === "sm" && "text-sm",
          size === "md" && "text-base",
          size === "lg" && "text-2xl",
          strikeThrough && "text-muted-foreground line-through",
          className,
        )}
      >
        {currency}
        {amount.toFixed(2)}
      </span>
    )
  },
)
Price.displayName = "Price"

export { Price }
