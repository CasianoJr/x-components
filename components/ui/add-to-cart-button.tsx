"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ShoppingCart } from "lucide-react"

interface AddToCartButtonProps extends Omit<ButtonProps, "children"> {
  onClick: () => void | Promise<void>
  loading?: boolean
  quantity?: number
  children?: React.ReactNode
}

const AddToCartButton = React.forwardRef<HTMLButtonElement, AddToCartButtonProps>(
  (
    { onClick, loading = false, disabled = false, quantity = 1, children, className, ...props },
    ref,
  ) => {
    return (
      <Button
        ref={ref}
        onClick={onClick}
        disabled={disabled || loading}
        className={cn("gap-2", className)}
        {...props}
      >
        {loading ? <Spinner size="sm" /> : <ShoppingCart className="h-4 w-4" />}
        {children ?? (loading ? "Adding..." : `Add to Cart${quantity > 1 ? ` (${quantity})` : ""}`)}
      </Button>
    )
  },
)
AddToCartButton.displayName = "AddToCartButton"

export { AddToCartButton }
export type { AddToCartButtonProps }
