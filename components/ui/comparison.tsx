import * as React from "react"
import { cn } from "@/lib/utils"

interface ComparisonItem {
  label: string
  value: number
  color?: string
}

interface ComparisonProps extends React.HTMLAttributes<HTMLDivElement> {
  items: ComparisonItem[]
  maxValue?: number
  showValues?: boolean
}

const Comparison = React.forwardRef<HTMLDivElement, ComparisonProps>(
  ({ items, maxValue, showValues = true, className }, ref) => {
    const max = maxValue ?? Math.max(...items.map((i) => i.value))

    return (
      <div ref={ref} className={cn("space-y-2", className)}>
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-24 text-sm text-muted-foreground">{item.label}</span>
            <div className="flex flex-1 items-center gap-2">
              <div className="h-4 flex-1 rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${(item.value / max) * 100}%`,
                    backgroundColor: item.color ?? "hsl(var(--primary))",
                  }}
                />
              </div>
              {showValues && (
                <span className="w-10 text-right text-sm font-medium">{item.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  },
)
Comparison.displayName = "Comparison"

export { Comparison, type ComparisonItem }
