import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressCircularProps {
  value: number
  size?: number
  strokeWidth?: number
  className?: string
}

const ProgressCircular = React.forwardRef<HTMLDivElement, ProgressCircularProps>(
  ({ value, size = 64, strokeWidth = 6, className }, ref) => {
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const offset = circumference - (value / 100) * circumference

    return (
      <div ref={ref} className={cn("inline-flex items-center justify-center", className)}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            className="fill-none stroke-muted"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="fill-none stroke-primary transition-all duration-500"
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-sm font-semibold">{Math.round(value)}%</span>
      </div>
    )
  },
)
ProgressCircular.displayName = "ProgressCircular"

export { ProgressCircular }
