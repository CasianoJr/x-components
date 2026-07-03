import * as React from "react"
import { cn } from "@/lib/utils"

interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "vertical" | "horizontal"
  gap?: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"
}

const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className, direction = "vertical", gap = "4", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          direction === "vertical" ? "flex flex-col" : "flex flex-row",
          gap && `gap-${gap}`,
          className,
        )}
        {...props}
      />
    )
  },
)
Stack.displayName = "Stack"

export { Stack }
