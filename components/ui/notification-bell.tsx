import * as React from "react"
import { cn } from "@/lib/utils"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Notification {
  id: string
  title: string
  description?: string
  timestamp: string
  read?: boolean
}

interface NotificationBellProps {
  notifications: Notification[]
  onNotificationClick?: (id: string) => void
  onMarkAllRead?: () => void
  className?: string
}

const NotificationBell = React.forwardRef<HTMLDivElement, NotificationBellProps>(
  ({ notifications, onNotificationClick, onMarkAllRead, className }, _ref) => {
    const unread = notifications.filter((n) => !n.read).length

    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" className={cn("relative", className)}>
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger-500 px-1 text-[10px] font-bold text-danger-foreground">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-sm font-semibold">Notifications</p>
            {unread > 0 && onMarkAllRead && (
              <button
                onClick={onMarkAllRead}
                className="text-xs text-primary hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          <ScrollArea className="h-[300px]">
            {notifications.length === 0 ? (
              <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
                No notifications
              </div>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  onClick={() => onNotificationClick?.(n.id)}
                  className={cn(
                    "flex w-full gap-3 border-b border-border px-4 py-3 text-left transition-colors hover:bg-muted/50",
                    !n.read && "bg-muted/30",
                  )}
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    {n.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">{n.description}</p>
                    )}
                    <p className="mt-1 text-[10px] text-muted-foreground">{n.timestamp}</p>
                  </div>
                </button>
              ))
            )}
          </ScrollArea>
        </PopoverContent>
      </Popover>
    )
  },
)
NotificationBell.displayName = "NotificationBell"

export { NotificationBell, type Notification }
