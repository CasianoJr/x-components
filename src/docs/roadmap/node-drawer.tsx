"use client"

import { useCallback, useEffect, useState } from "react"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Circle, X } from "lucide-react"
import { nodeMetadata } from "./data"

const STORAGE_KEY = "roadmap-progress"

function getProgress(): string[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

function setProgress(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

interface NodeDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  nodeId: string | null
}

export function NodeDrawer({ open, onOpenChange, nodeId }: NodeDrawerProps) {
  const [completed, setCompleted] = useState<string[]>([])

  useEffect(() => {
    setCompleted(getProgress())
  }, [open])

  const meta = nodeId ? nodeMetadata[nodeId] : null

  const toggleComplete = useCallback(() => {
    if (!nodeId) return
    setCompleted((prev) => {
      const next = prev.includes(nodeId) ? prev.filter((id) => id !== nodeId) : [...prev, nodeId]
      setProgress(next)
      return next
    })
  }, [nodeId])

  if (!meta) return null

  const isComplete = completed.includes(nodeId!)

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col gap-0 p-0">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold">{meta.title}</h2>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <X className="size-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          <p className="text-sm text-muted-foreground">{meta.description}</p>

          {/* Sub-items */}
          {meta.subItems.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Topics
              </h3>
              <ul className="space-y-1.5">
                {meta.subItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Resources */}
          {meta.resources.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Resources
              </h3>
              <ul className="space-y-1">
                {meta.resources.map((r) => (
                  <li key={r} className="text-sm text-muted-foreground/80">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prerequisites */}
          {meta.prerequisites.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Prerequisites
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {meta.prerequisites.map((id) => {
                  const prereq = nodeMetadata[id]
                  return (
                    <span
                      key={id}
                      className="inline-block rounded-md border bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {prereq?.title ?? id}
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          {/* Related Topics */}
          {meta.relatedTopics.length > 0 && (
            <div className="mt-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/60">
                Related Topics
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {meta.relatedTopics.map((id) => {
                  const related = nodeMetadata[id]
                  return (
                    <span
                      key={id}
                      className="inline-block rounded-md border bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {related?.title ?? id}
                    </span>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Mark as Complete */}
        <div className="border-t px-6 py-4">
          <Button
            variant={isComplete ? "default" : "outline"}
            className="w-full gap-2"
            onClick={toggleComplete}
          >
            {isComplete ? (
              <CheckCircle2 className="size-4 text-green-500" />
            ) : (
              <Circle className="size-4" />
            )}
            {isComplete ? "Completed" : "Mark as Complete"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
