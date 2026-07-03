import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface ProgressStep {
  label: string
  description?: string
}

interface ProgressStepsProps {
  steps: ProgressStep[]
  currentStep: number
  className?: string
}

const ProgressSteps = React.forwardRef<HTMLDivElement, ProgressStepsProps>(
  ({ steps, currentStep, className }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-0", className)}>
        {steps.map((step, i) => {
          const completed = i < currentStep
          const active = i === currentStep
          return (
            <div key={i} className="relative flex gap-3 pb-6 last:pb-0">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors",
                    completed && "border-primary bg-primary text-primary-foreground",
                    active && "border-primary text-primary",
                    !completed && !active && "border-muted-foreground text-muted-foreground",
                  )}
                >
                  {completed ? <Check size={14} /> : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={cn(
                      "mt-1 h-full w-0.5",
                      completed ? "bg-primary" : "bg-border",
                    )}
                  />
                )}
              </div>
              <div className="flex-1 pt-1">
                <p
                  className={cn(
                    "text-sm font-medium",
                    active && "text-foreground",
                    !active && "text-muted-foreground",
                  )}
                >
                  {step.label}
                </p>
                {step.description && (
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  },
)
ProgressSteps.displayName = "ProgressSteps"

export { ProgressSteps, type ProgressStep }
