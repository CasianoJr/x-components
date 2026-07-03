import * as React from "react"
import { cn } from "@/lib/utils"

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface MarkProps extends React.HTMLAttributes<HTMLElement> {}

const Mark = React.forwardRef<HTMLElement, MarkProps>(
  ({ className, ...props }, ref) => {
    return (
      <mark
        ref={ref}
        className={cn(
          "rounded bg-yellow-200 px-1 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-200",
          className,
        )}
        {...props}
      />
    )
  },
)
Mark.displayName = "Mark"

export { Mark }
