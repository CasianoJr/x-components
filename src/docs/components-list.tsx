"use client"

import { useState, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { componentRegistry, categoryGroups } from "@/lib/component-data"

export function ComponentsListPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get("q") ?? "")
  const activeCategory = searchParams.get("category")

  const filtered = useMemo(() => {
    let items = componentRegistry
    if (search.trim()) {
      const q = search.toLowerCase()
      items = items.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q),
      )
    }
    if (activeCategory) {
      items = items.filter((c) => c.category.toLowerCase() === activeCategory)
    }
    return items
  }, [search, activeCategory])

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold">Components</h1>
        <p className="text-muted-foreground">
          Browse all {componentRegistry.length} components across {categoryGroups.length}{" "}
          categories.
        </p>
      </div>

      <div className="relative mb-6">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search components by name or description..."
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

      {activeCategory && (
        <div className="mb-4 flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Filtered by:</span>
          <Badge variant="secondary" className="gap-1">
            {activeCategory}
            <button
              onClick={() => router.push("/components")}
              className="ml-1 hover:text-foreground"
            >
              <X className="size-3" />
            </button>
          </Badge>
        </div>
      )}

      <ScrollArea className="h-[calc(100vh-280px)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((comp) => (
            <button
              key={comp.id}
              onClick={() => router.push(`/components/${comp.id}`)}
              className="group rounded-lg border p-4 text-left transition-all hover:border-primary/50 hover:shadow-sm"
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="font-semibold group-hover:text-primary">{comp.name}</h3>
                <Badge variant="outline" className="shrink-0 text-[10px]">
                  {comp.category}
                </Badge>
              </div>
              <p className="line-clamp-2 text-sm text-muted-foreground">{comp.description}</p>
              {comp.badges.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {comp.badges.map((badge) => (
                    <Badge key={badge} variant="secondary" className="text-[10px]">
                      {badge}
                    </Badge>
                  ))}
                </div>
              )}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg font-medium">No components found</p>
            <p className="text-sm text-muted-foreground">
              Try a different search term or clear the filter.
            </p>
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
