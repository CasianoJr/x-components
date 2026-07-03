import * as React from "react"
import { cn } from "@/lib/utils"

interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "row" | "col" | "row-reverse" | "col-reverse"
  wrap?: "wrap" | "nowrap" | "wrap-reverse"
  justify?: "start" | "end" | "center" | "between" | "around" | "evenly"
  align?: "start" | "end" | "center" | "baseline" | "stretch"
  gap?: "0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10"
}

const justifyMap = {
  start: "justify-start",
  end: "justify-end",
  center: "justify-center",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly",
} as const

const alignMap = {
  start: "items-start",
  end: "items-end",
  center: "items-center",
  baseline: "items-baseline",
  stretch: "items-stretch",
} as const

const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ className, direction, wrap, justify, align, gap, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          direction && `flex-${direction}`,
          wrap && `flex-${wrap}`,
          justify && justifyMap[justify],
          align && alignMap[align],
          gap && `gap-${gap}`,
          className,
        )}
        {...props}
      />
    )
  },
)
Flex.displayName = "Flex"

export { Flex }
