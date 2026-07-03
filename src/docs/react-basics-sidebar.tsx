"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, ChevronRight } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { getReactDocsByCategory } from "./react-basics/react-data"

export function ReactBasicsSidebar() {
  const pathname = usePathname()
  const [search, setSearch] = useState("")

  const groups = useMemo(() => getReactDocsByCategory(), [])
  const filtered = useMemo(() => {
    if (!search.trim()) return groups
    const q = search.toLowerCase()
    const result: Record<string, (typeof groups)[string]> = {}
    for (const [cat, items] of Object.entries(groups)) {
      const filtered = items.filter(
        (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
      )
      if (filtered.length > 0) result[cat] = filtered
    }
    return result
  }, [search, groups])

  const isActive = (id: string) => {
    const prefix = id.startsWith("use-") ? "hooks" : "api"
    return pathname === `/react-basics/${prefix}/${id}`
  }

  return (
    <aside className="flex h-full flex-col border-r bg-sidebar-background">
      <div className="border-b p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search hooks and APIs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 text-sm"
          />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <nav className="p-2">
          {Object.entries(filtered).map(([category, items]) => (
            <div key={category} className="mb-3">
              <h4 className="sticky top-0 px-2 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {category}
              </h4>
              {items.map((item) => {
                const prefix = item.id.startsWith("use-") ? "hooks" : "api"
                return (
                  <Link
                    key={item.id}
                    href={`/react-basics/${prefix}/${item.id}`}
                    className={cn(
                      "flex items-center gap-1 rounded-md px-2 py-1.5 text-sm transition-colors",
                      isActive(item.id)
                        ? "bg-accent font-medium text-accent-foreground"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    <ChevronRight
                      className={cn(
                        "size-3 shrink-0 transition-transform",
                        isActive(item.id) ? "rotate-90" : "opacity-0",
                      )}
                    />
                    <span className="truncate">{item.name}</span>
                  </Link>
                )
              })}
            </div>
          ))}
          {Object.keys(filtered).length === 0 && (
            <p className="px-2 py-8 text-center text-sm text-muted-foreground">
              No hooks or APIs found
            </p>
          )}
        </nav>
      </ScrollArea>
    </aside>
  )
}
