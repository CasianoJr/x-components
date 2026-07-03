import * as React from "react"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PagerItem {
  label: string
  href: string
}

interface PagerProps {
  previous?: PagerItem
  next?: PagerItem
  className?: string
}

const Pager = React.forwardRef<HTMLDivElement, PagerProps>(
  ({ previous, next, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between gap-4 border-t border-border pt-6",
          className,
        )}
      >
        <div>
          {previous ? (
            <a href={previous.href}>
              <Button variant="ghost" className="gap-1">
                <ChevronLeft size={16} />
                {previous.label}
              </Button>
            </a>
          ) : (
            <div />
          )}
        </div>
        <div>
          {next ? (
            <a href={next.href}>
              <Button variant="ghost" className="gap-1">
                {next.label}
                <ChevronRight size={16} />
              </Button>
            </a>
          ) : null}
        </div>
      </div>
    )
  },
)
Pager.displayName = "Pager"

export { Pager, type PagerItem }
