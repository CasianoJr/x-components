"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { customHooks, getCustomHooksByCategory } from "./hooks-data"

export function CustomHooksPage() {
  const router = useRouter()
  const [search, setSearch] = useState("")

  const groups = useMemo(() => getCustomHooksByCategory(), [])
  const filteredGroups = useMemo(() => {
    if (!search.trim()) return groups
    const q = search.toLowerCase()
    const result: Record<string, typeof customHooks> = {}
    for (const [cat, items] of Object.entries(groups)) {
      const filtered = items.filter(
        (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
      )
      if (filtered.length > 0) result[cat] = filtered
    }
    return result
  }, [search, groups])

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Custom Hooks</h1>
        <p className="text-muted-foreground">
          A collection of {customHooks.length} production-ready custom React hooks for common
          patterns.
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search hooks by name or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 pr-9"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <ScrollArea className="h-[calc(100vh-300px)]">
        {Object.entries(filteredGroups).map(([category, items]) => (
          <section key={category} className="mb-10">
            <h2 className="mb-4 text-xl font-semibold">{category}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => router.push(`/custom-hooks/${item.id}`)}
                  className="group rounded-lg border p-4 text-left transition-all hover:border-primary/50 hover:shadow-sm"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <h3 className="font-mono text-sm font-semibold group-hover:text-primary">
                      {item.name}
                    </h3>
                    <Badge variant="outline" className="text-[10px]">
                      {item.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </button>
              ))}
            </div>
          </section>
        ))}
      </ScrollArea>
    </div>
  )
}
