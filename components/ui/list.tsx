import * as React from "react"
import { cn } from "@/lib/utils"

interface ListProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "unordered" | "ordered"
}

const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ className, variant = "unordered", ...props }, ref) => {
    const Comp = variant === "ordered" ? "ol" : "ul"
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <Comp ref={ref as any}
        className={cn(
          variant === "ordered" ? "list-decimal" : "list-disc",
          "my-4 ml-6 space-y-2 [&>li]:text-base",
          className,
        )}
        {...props}
      />
    )
  },
)
List.displayName = "List"

export { List }
