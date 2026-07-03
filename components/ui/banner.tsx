"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface BannerProps {
  variant?: "info" | "success" | "warning" | "danger"
  dismissible?: boolean
  onDismiss?: () => void
  className?: string
  children: React.ReactNode
}

const variantStyles = {
  info: "bg-primary text-primary-foreground",
  success: "bg-success-500 text-success-foreground",
  warning: "bg-warning-500 text-warning-foreground",
  danger: "bg-danger-500 text-danger-foreground",
}

const Banner = React.forwardRef<HTMLDivElement, BannerProps>(
  ({ variant = "info", dismissible = true, onDismiss, className, children }, ref) => {
    const [hidden, setHidden] = React.useState(false)

    if (hidden) return null

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex items-center justify-center px-4 py-2 text-center text-sm font-medium",
          variantStyles[variant],
          className,
        )}
      >
        {children}
        {dismissible && (
          <button
            onClick={() => {
              setHidden(true)
              onDismiss?.()
            }}
            className="absolute right-2 rounded-sm p-1 opacity-80 hover:opacity-100"
            aria-label="Dismiss"
          >
            <X size={14} />
          </button>
        )}
      </div>
    )
  },
)
Banner.displayName = "Banner"

export { Banner }
