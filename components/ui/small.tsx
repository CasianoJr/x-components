import * as React from "react"
import { cn } from "@/lib/utils"

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface SmallProps extends React.HTMLAttributes<HTMLElement> {}

const Small = React.forwardRef<HTMLElement, SmallProps>(
  ({ className, ...props }, ref) => {
    return (
      <small
        ref={ref}
        className={cn("text-sm font-medium leading-none", className)}
        {...props}
      />
    )
  },
)
Small.displayName = "Small"

export { Small }
