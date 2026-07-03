import * as React from "react"
import { cn } from "@/lib/utils"

interface CalloutProps {
  variant?: "info" | "success" | "warning" | "danger"
  icon?: React.ComponentType<{ size?: number; className?: string }>
  className?: string
  children: React.ReactNode
}

const variantStyles = {
  info: "border-info-500/30 bg-info-50 text-info-900 dark:bg-info-900/20 dark:text-info-50",
  success:
    "border-success-500/30 bg-success-50 text-success-900 dark:bg-success-900/20 dark:text-success-50",
  warning:
    "border-warning-500/30 bg-warning-50 text-warning-900 dark:bg-warning-900/20 dark:text-warning-50",
  danger:
    "border-danger-500/30 bg-danger-50 text-danger-900 dark:bg-danger-900/20 dark:text-danger-50",
}

const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  ({ variant = "info", icon: Icon, className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-start gap-3 rounded-lg border p-4 text-sm",
          variantStyles[variant],
          className,
        )}
      >
        {Icon && <Icon size={18} className="mt-0.5 shrink-0" />}
        <div className="flex-1">{children}</div>
      </div>
    )
  },
)
Callout.displayName = "Callout"

export { Callout }
