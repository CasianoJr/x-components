import * as React from "react"
import { cn } from "@/lib/utils"

interface DescriptionItem {
  term: string
  description: React.ReactNode
}

interface DescriptionListProps {
  items: DescriptionItem[]
  className?: string
}

const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ items, className }, ref) => {
    return (
      <dl ref={ref} className={cn("divide-y divide-border", className)}>
        {items.map((item, i) => (
          <div key={i} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
            <dt className="min-w-[120px] text-sm font-medium text-muted-foreground">
              {item.term}
            </dt>
            <dd className="text-sm">{item.description}</dd>
          </div>
        ))}
      </dl>
    )
  },
)
DescriptionList.displayName = "DescriptionList"

export { DescriptionList, type DescriptionItem }
