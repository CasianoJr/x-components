"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp } from "lucide-react"

interface NumberInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange"
> {
  min?: number
  max?: number
  step?: number
  value?: number
  onChange?: (value: number) => void
}

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ className, min, max, step = 1, value, onChange, disabled, ...props }, ref) => {
    const increment = () => {
      if (onChange && value !== undefined) {
        const next = Math.min(value + step, max ?? Infinity)
        onChange(next)
      }
    }
    const decrement = () => {
      if (onChange && value !== undefined) {
        const next = Math.max(value - step, min ?? -Infinity)
        onChange(next)
      }
    }

    return (
      <div className="relative">
        <input
          ref={ref}
          type="number"
          value={value}
          onChange={(e) => onChange?.(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className={cn(
            "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pr-8 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
            className,
          )}
          {...props}
        />
        <div className="absolute right-0 top-0 flex h-full flex-col">
          <button
            type="button"
            onClick={increment}
            disabled={disabled || (max !== undefined && value !== undefined && value >= max)}
            className="flex h-1/2 items-center justify-center rounded-tr-md px-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
            aria-label="Increment"
          >
            <ChevronUp size={12} />
          </button>
          <button
            type="button"
            onClick={decrement}
            disabled={disabled || (min !== undefined && value !== undefined && value <= min)}
            className="flex h-1/2 items-center justify-center rounded-br-md px-1.5 text-muted-foreground hover:text-foreground disabled:opacity-30"
            aria-label="Decrement"
          >
            <ChevronDown size={12} />
          </button>
        </div>
      </div>
    )
  },
)
NumberInput.displayName = "NumberInput"

export { NumberInput }
