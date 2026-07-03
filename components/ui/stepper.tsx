import * as React from "react"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface StepperStep {
  label: string
  description?: string
}

interface StepperProps {
  steps: StepperStep[]
  currentStep: number
  className?: string
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  ({ steps, currentStep, className }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center", className)}>
        {steps.map((step, i) => {
          const completed = i < currentStep
          const active = i === currentStep
          return (
            <React.Fragment key={i}>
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
                <p className={cn("mt-1 text-xs", active ? "font-medium" : "text-muted-foreground")}>
                  {step.label}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-0.5 flex-1",
                    completed ? "bg-primary" : "bg-border",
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
Stepper.displayName = "Stepper"

export { Stepper, type StepperStep }
