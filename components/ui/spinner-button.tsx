import * as React from "react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

interface SpinnerButtonProps extends ButtonProps {
  loading?: boolean
  loadingText?: string
}

const SpinnerButton = React.forwardRef<HTMLButtonElement, SpinnerButtonProps>(
  ({ loading, loadingText, disabled, children, ...props }, ref) => {
    return (
      <Button ref={ref} disabled={disabled || loading} {...props}>
        {loading && <Spinner size="sm" className="mr-2" />}
        {loading && loadingText ? loadingText : children}
      </Button>
    )
  },
)
SpinnerButton.displayName = "SpinnerButton"

export { SpinnerButton }
