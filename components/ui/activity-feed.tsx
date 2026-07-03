import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

interface ActivityItem {
  user: { name: string; avatar?: string; initials: string }
  action: string
  target?: string
  timestamp: string
}

interface ActivityFeedProps {
  items: ActivityItem[]
  className?: string
}

const ActivityFeed = React.forwardRef<HTMLDivElement, ActivityFeedProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-0", className)}>
        {items.map((item, i) => (
          <div key={i} className="relative flex gap-3 pb-6 last:pb-0">
            <div className="flex flex-col items-center">
              <Avatar className="h-8 w-8">
                <AvatarImage src={item.user.avatar} alt={item.user.name} />
                <AvatarFallback className="text-xs">{item.user.initials}</AvatarFallback>
              </Avatar>
              {i < items.length - 1 && (
                <div className="mt-1 h-full w-px bg-border" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm">
                <span className="font-medium">{item.user.name}</span>
                {" "}{item.action}
                {item.target && (
                  <span className="font-medium"> {item.target}</span>
                )}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    )
  },
)
ActivityFeed.displayName = "ActivityFeed"

export { ActivityFeed, type ActivityItem }
