import * as React from "react"
import { cn } from "@/lib/utils"

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface CenterProps extends React.HTMLAttributes<HTMLDivElement> {}

const Center = React.forwardRef<HTMLDivElement, CenterProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex items-center justify-center", className)}
        {...props}
      />
    )
  },
)
Center.displayName = "Center"

export { Center }
