"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string
}

const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, alt = "", fallback, onError, ...props }, ref) => {
    const [error, setError] = React.useState(false)

    if (error && fallback) {
      return (
        <div
          className={cn(
            "flex items-center justify-center rounded-md bg-muted text-xs text-muted-foreground",
            className,
          )}
          style={{ minHeight: 100 }}
        >
          {fallback}
        </div>
      )
    }

    return (
      <img
        ref={ref}
        alt={alt}
        loading="lazy"
        onError={(e) => {
          setError(true)
          onError?.(e)
        }}
        className={cn("rounded-md object-cover", className)}
        {...props}
      />
    )
  },
)
Image.displayName = "Image"

export { Image }
