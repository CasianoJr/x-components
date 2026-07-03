import * as React from "react"
import { cn } from "@/lib/utils"

interface GaugeProps {
  value: number
  min?: number
  max?: number
  size?: number
  strokeWidth?: number
  className?: string
}

const Gauge = React.forwardRef<HTMLDivElement, GaugeProps>(
  ({ value, min = 0, max = 100, size = 120, strokeWidth = 8, className }, ref) => {
    const normalized = Math.max(min, Math.min(max, value))
    const fraction = (normalized - min) / (max - min)
    const angle = 180 + fraction * 180
    const rad = (angle * Math.PI) / 180
    const cx = size / 2
    const cy = size / 2
    const r = (size - strokeWidth) / 2

    const x = cx + r * Math.cos(rad)
    const y = cy + r * Math.sin(rad)

    const largeArc = fraction > 0.5 ? 1 : 0
    const sweep = 1

    const path =
      fraction === 0
        ? ""
        : `M ${cx - r} ${cy} A ${r} ${r} 0 ${largeArc} ${sweep} ${x} ${y}`

    return (
      <div ref={ref} className={cn("inline-flex flex-col items-center", className)}>
        <svg width={size} height={size}>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-border"
          />
          {path && (
            <path
              d={path}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              className="text-primary"
            />
          )}
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-foreground text-xl font-bold"
          >
            {Math.round(fraction * 100)}%
          </text>
        </svg>
      </div>
    )
  },
)
Gauge.displayName = "Gauge"

export { Gauge }
