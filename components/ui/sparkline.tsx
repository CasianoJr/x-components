import * as React from "react"
import { cn } from "@/lib/utils"

interface SparklineProps extends React.HTMLAttributes<HTMLDivElement> {
  data: number[]
  width?: number
  height?: number
  color?: string
}

const Sparkline = React.forwardRef<HTMLDivElement, SparklineProps>(
  ({ data, width = 120, height = 32, color = "hsl(var(--primary))", className }, ref) => {
    if (data.length === 0) return null

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1
    const stepX = width / (data.length - 1)

    const points = data
      .map((v, i) => `${i * stepX},${height - ((v - min) / range) * (height - 4) - 2}`)
      .join(" ")

    return (
      <div ref={ref} className={cn("inline-flex", className)}>
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          <polyline
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>
      </div>
    )
  },
)
Sparkline.displayName = "Sparkline"

export { Sparkline }
