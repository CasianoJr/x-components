import * as React from "react"
import { cn } from "@/lib/utils"

interface AppShellProps {
  navbar?: React.ReactNode
  sidebar?: React.ReactNode
  children: React.ReactNode
  className?: string
}

const AppShell = React.forwardRef<HTMLDivElement, AppShellProps>(
  ({ navbar, sidebar, children, className }, ref) => {
    return (
      <div ref={ref} className="flex min-h-screen flex-col">
        {navbar && <div>{navbar}</div>}
        <div className="flex flex-1">
          {sidebar && (
            <aside className="hidden w-60 shrink-0 border-r border-border md:block">
              {sidebar}
            </aside>
          )}
          <main className={cn("flex-1 p-6", className)}>{children}</main>
        </div>
      </div>
    )
  },
)
AppShell.displayName = "AppShell"

export { AppShell }
