import * as React from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface TrendProps extends React.HTMLAttributes<HTMLSpanElement> {
  value: number
  format?: "percentage" | "number"
}

const Trend = React.forwardRef<HTMLSpanElement, TrendProps>(
  ({ value, format = "percentage", className }, ref) => {
    const positive = value > 0
    const negative = value < 0

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 text-sm font-medium",
          positive && "text-success-foreground",
          negative && "text-danger-foreground",
          !positive && !negative && "text-muted-foreground",
          className,
        )}
      >
        {positive ? (
          <TrendingUp size={14} />
        ) : negative ? (
          <TrendingDown size={14} />
        ) : (
          <Minus size={14} />
        )}
        {format === "percentage"
          ? `${Math.abs(value).toFixed(1)}%`
          : Math.abs(value).toLocaleString()}
      </span>
    )
  },
)
Trend.displayName = "Trend"

export { Trend }
