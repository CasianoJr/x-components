import * as React from "react"
import { cn } from "@/lib/utils"

interface NavbarProps {
  logo?: React.ReactNode
  children?: React.ReactNode
  actions?: React.ReactNode
  className?: string
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ logo, children, actions, className }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6",
          className,
        )}
      >
        {logo && <div className="shrink-0">{logo}</div>}
        {children && (
          <div className="flex flex-1 items-center gap-4">{children}</div>
        )}
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </nav>
    )
  },
)
Navbar.displayName = "Navbar"

export { Navbar }
