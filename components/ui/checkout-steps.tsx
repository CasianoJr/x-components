import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface Step {
  label: string
  description?: string
}

interface CheckoutStepsProps {
  steps: Step[]
  currentStep: number
  orientation?: "horizontal" | "vertical"
  className?: string
}

const CheckoutSteps = React.forwardRef<HTMLDivElement, CheckoutStepsProps>(
  ({ steps, currentStep, orientation = "horizontal", className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          orientation === "horizontal" ? "flex items-center gap-0" : "flex flex-col gap-0",
          className,
        )}
      >
        {steps.map((step, i) => {
          const completed = i < currentStep
          const active = i === currentStep
          return (
            <React.Fragment key={i}>
              <div className={cn("flex items-center gap-2", orientation === "vertical" && "mb-2")}>
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors",
                    completed && "bg-primary text-primary-foreground",
                    active && "border-2 border-primary text-primary",
                    !completed &&
                      !active &&
                      "border-2 border-muted-foreground/30 text-muted-foreground",
                  )}
                >
                  {completed ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <div className={cn(orientation === "vertical" ? "flex-col" : "")}>
                  <p
                    className={cn(
                      "text-sm font-medium leading-tight",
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
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    orientation === "horizontal"
                      ? "mx-2 h-px flex-1 bg-border"
                      : "ml-4 h-4 w-px bg-border",
                  )}
                />
              )}
            </React.Fragment>
          )
        })}
      </div>
    )
  },
)
CheckoutSteps.displayName = "CheckoutSteps"

export { CheckoutSteps }
export type { Step, CheckoutStepsProps }
