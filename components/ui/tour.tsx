"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface TourStep {
  target: string
  title: string
  content: string
  placement?: "top" | "bottom" | "left" | "right"
}

interface TourProps {
  steps: TourStep[]
  open: boolean
  onClose: () => void
  onComplete: () => void
  className?: string
}

const Tour = React.forwardRef<HTMLDivElement, TourProps>(
  ({ steps, open, onClose, onComplete, className }, ref) => {
    const [current, setCurrent] = React.useState(0)
    const [pos, setPos] = React.useState({ top: 0, left: 0 })
    const step = steps[current]

    React.useEffect(() => {
      if (!open || !step) return
      const el = document.querySelector(step.target)
      if (el) {
        const rect = el.getBoundingClientRect()
        const placement = step.placement ?? "bottom"
        const gap = 12
        setPos({
          top:
            placement === "bottom"
              ? rect.bottom + gap
              : placement === "top"
                ? rect.top - gap
                : rect.top + rect.height / 2,
          left:
            placement === "right"
              ? rect.right + gap
              : placement === "left"
                ? rect.left - gap
                : rect.left + rect.width / 2 - 160,
        })
      }
    }, [open, step])

    React.useEffect(() => {
      if (open) setCurrent(0)
    }, [open])

    if (!open || !step) return null

    const isLast = current === steps.length - 1

    return (
      <div
        ref={ref}
        className={cn("fixed inset-0 z-50 flex items-start justify-center bg-black/50", className)}
      >
        <div
          className="absolute w-80 rounded-lg border bg-popover p-4 shadow-lg"
          style={{ top: pos.top, left: pos.left }}
        >
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              {current + 1} / {steps.length}
            </span>
            <button
              onClick={onClose}
              className="rounded-sm p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <h4 className="mb-1 text-sm font-semibold">{step.title}</h4>
          <p className="mb-4 text-sm text-muted-foreground">{step.content}</p>
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Skip
            </Button>
            <div className="flex gap-2">
              {current > 0 && (
                <Button variant="outline" size="sm" onClick={() => setCurrent((p) => p - 1)}>
                  Prev
                </Button>
              )}
              <Button
                size="sm"
                onClick={() => {
                  if (isLast) {
                    onComplete()
                  } else {
                    setCurrent((p) => p + 1)
                  }
                }}
              >
                {isLast ? "Done" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  },
)
Tour.displayName = "Tour"

export { Tour }
export type { TourStep, TourProps }
