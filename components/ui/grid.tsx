import * as React from "react"
import { cn } from "@/lib/utils"

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 5 | 6
  gap?: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"
}

const gridCols: Record<number, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
}

const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, cols = 1, gap = "4", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid",
          gridCols[cols],
          gap && `gap-${gap}`,
          className,
        )}
        {...props}
      />
    )
  },
)
Grid.displayName = "Grid"

export { Grid }
