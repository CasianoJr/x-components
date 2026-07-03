import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const textVariants = cva("", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
    color: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      success: "text-success-500",
      warning: "text-warning-500",
      danger: "text-danger-500",
    },
  },
  defaultVariants: {
    size: "md",
    weight: "normal",
    color: "default",
  },
})

interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLParagraphElement>, "color">,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div" | "label"
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, size, weight, color, as, ...props }, ref) => {
    const Comp = as ?? "p"
    const allProps = {
      ref: ref as React.Ref<HTMLElement>,
      className: cn(textVariants({ size, weight, color, className })),
      ...props,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return <Comp {...(allProps as any)} />
  },
)
Text.displayName = "Text"

export { Text, textVariants }
