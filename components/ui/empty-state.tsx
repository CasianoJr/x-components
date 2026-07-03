import * as React from "react"
import { cn } from "@/lib/utils"
import { Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon?: React.ComponentType<{ size?: number; className?: string }>
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon: Icon, title, description, action, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12 text-center",
          className,
        )}
      >
        <div className="mb-4 rounded-full bg-muted p-3 text-muted-foreground">
          {Icon ? <Icon size={32} /> : <Inbox size={32} />}
        </div>
        <h3 className="mb-1 text-lg font-semibold">{title}</h3>
        {description && (
          <p className="mb-4 max-w-sm text-sm text-muted-foreground">{description}</p>
        )}
        {action && (
          <Button variant="outline" size="sm" onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>
    )
  },
)
EmptyState.displayName = "EmptyState"

export { EmptyState }
