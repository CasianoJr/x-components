"use client"

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export function SidebarShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <Sheet>
        <SheetTrigger asChild>
          <button className="fixed left-2 top-2 z-50 flex size-9 items-center justify-center rounded-md border bg-background shadow-sm hover:bg-accent lg:hidden">
            <Menu className="size-5" />
            <span className="sr-only">Open sidebar</span>
          </button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          {sidebar}
        </SheetContent>
      </Sheet>
      <div className="hidden w-64 shrink-0 lg:block">{sidebar}</div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
