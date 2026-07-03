import * as React from "react"
import { cn } from "@/lib/utils"

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface MutedProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const Muted = React.forwardRef<HTMLParagraphElement, MutedProps>(
  ({ className, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn("text-sm text-muted-foreground", className)}
        {...props}
      />
    )
  },
)
Muted.displayName = "Muted"

export { Muted }
