"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Minus, Plus } from "lucide-react"

interface QuantitySelectorProps {
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
  disabled?: boolean
  className?: string
}

const QuantitySelector = React.forwardRef<HTMLDivElement, QuantitySelectorProps>(
  ({ value, min = 1, max = 99, onChange, disabled = false, className }, ref) => {
    const dec = () => onChange(Math.max(min, value - 1))
    const inc = () => onChange(Math.min(max, value + 1))

    return (
      <div ref={ref} className={cn("flex items-center gap-0", className)}>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-r-none"
          disabled={disabled || value <= min}
          onClick={dec}
        >
          <Minus className="h-3 w-3" />
        </Button>
        <div className="flex h-9 w-10 items-center justify-center border-y text-sm font-medium tabular-nums">
          {value}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="h-9 w-9 rounded-l-none"
          disabled={disabled || value >= max}
          onClick={inc}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    )
  },
)
QuantitySelector.displayName = "QuantitySelector"

export { QuantitySelector }
export type { QuantitySelectorProps }
