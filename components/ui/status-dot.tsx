import * as React from "react"
import { cn } from "@/lib/utils"

interface StatusDotProps {
  status: "online" | "offline" | "away" | "busy"
  size?: number
  className?: string
}

const statusColors: Record<string, string> = {
  online: "bg-success-500",
  offline: "bg-muted-foreground",
  away: "bg-warning-500",
  busy: "bg-danger-500",
}

const StatusDot = React.forwardRef<HTMLSpanElement, StatusDotProps>(
  ({ status, size = 8, className }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-block rounded-full",
          statusColors[status],
          className,
        )}
        style={{ width: size, height: size }}
        aria-label={status}
      />
    )
  },
)
StatusDot.displayName = "StatusDot"

export { StatusDot }
