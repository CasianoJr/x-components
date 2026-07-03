import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

interface AvatarGroupItem {
  src?: string
  alt?: string
  fallback: string
}

interface AvatarGroupProps {
  items: AvatarGroupItem[]
  max?: number
  size?: "sm" | "md" | "lg"
  className?: string
}

const sizeMap = {
  sm: "h-7 w-7 text-[10px]",
  md: "h-9 w-9 text-xs",
  lg: "h-11 w-11 text-sm",
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ items, max = 4, size = "md", className }, ref) => {
    const visible = items.slice(0, max)
    const remaining = items.length - max

    return (
      <div ref={ref} className={cn("flex -space-x-2", className)}>
        {visible.map((item, i) => (
          <Avatar key={i} className={cn("border-2 border-background", sizeMap[size])}>
            {item.src ? (
              <AvatarImage src={item.src} alt={item.alt ?? ""} />
            ) : null}
            <AvatarFallback>{item.fallback}</AvatarFallback>
          </Avatar>
        ))}
        {remaining > 0 && (
          <div
            className={cn(
              "flex items-center justify-center rounded-full border-2 border-background bg-muted text-xs font-medium text-muted-foreground",
              sizeMap[size],
            )}
          >
            +{remaining}
          </div>
        )}
      </div>
    )
  },
)
AvatarGroup.displayName = "AvatarGroup"

export { AvatarGroup, type AvatarGroupItem }
