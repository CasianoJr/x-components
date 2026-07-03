import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const headingVariants = cva("font-bold tracking-tight", {
  variants: {
    level: {
      h1: "scroll-m-20 text-4xl lg:text-5xl",
      h2: "scroll-m-20 text-3xl lg:text-4xl",
      h3: "scroll-m-20 text-2xl lg:text-3xl",
      h4: "scroll-m-20 text-xl lg:text-2xl",
      h5: "scroll-m-20 text-lg lg:text-xl",
      h6: "scroll-m-20 text-base lg:text-lg",
    },
  },
  defaultVariants: {
    level: "h1",
  },
})

interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level, as, ...props }, ref) => {
    const Comp = as ?? level ?? "h1"
    return (
      <Comp
        ref={ref}
        className={cn(headingVariants({ level: level ?? (as ?? "h1") }), className)}
        {...props}
      />
    )
  },
)
Heading.displayName = "Heading"

export { Heading, headingVariants }
