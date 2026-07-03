import * as React from "react"
import { cn } from "@/lib/utils"

interface TimelineItem {
  date: string
  title: string
  description?: string
}

interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-0", className)}>
        {items.map((item, i) => (
          <div key={i} className="relative flex gap-4 pb-8 last:pb-0">
            <div className="flex flex-col items-center">
              <div className="z-10 h-3 w-3 rounded-full border-2 border-primary bg-background" />
              {i < items.length - 1 && (
                <div className="mt-1 h-full w-px bg-border" />
              )}
            </div>
            <div className="flex-1 pt-[-2px]">
              <p className="text-xs text-muted-foreground">{item.date}</p>
              <p className="mt-0.5 font-medium">{item.title}</p>
              {item.description && (
                <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    )
  },
)
Timeline.displayName = "Timeline"

export { Timeline, type TimelineItem }
