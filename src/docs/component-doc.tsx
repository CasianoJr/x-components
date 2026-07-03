"use client"

import { useState, useCallback } from "react"
import { Check, Copy } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CodeBlock } from "@/components/ui/code-block"
import { ErrorBoundary } from "@/components/ui/error-boundary"
import { getComponentById, getEffectivePropGroups } from "@/lib/component-data"
import { componentPreviews } from "./component-previews"

interface ComponentDocProps {
  id: string
  sourceCode?: string
}

export function ComponentDoc({ id, sourceCode }: ComponentDocProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    if (!sourceCode) return
    try {
      await navigator.clipboard.writeText(sourceCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }, [sourceCode])

  const component = getComponentById(id)

  if (!component) {
    return null
  }

  const propGroups = getEffectivePropGroups(component)

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {component.category}
          </Badge>
          {component.badges.map((badge) => (
            <Badge key={badge} variant="secondary" className="text-xs">
              {badge}
            </Badge>
          ))}
        </div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight">{component.name}</h1>
        <p className="text-lg text-muted-foreground">{component.description}</p>
      </div>

      <Separator className="mb-8" />

      {component.examples.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Real-World Examples</h2>
          <div className="space-y-8">
            {component.examples.map((ex, i) => (
              <div key={i}>
                <h3 className="mb-1 text-sm font-semibold">
                  {i + 1}. {ex.title}
                </h3>
                <p className="mb-2 text-sm text-muted-foreground">{ex.description}</p>
                {componentPreviews[component.id]?.[i] && (
                  <div className="mb-3 rounded-lg border bg-muted/30 p-4">
                    <ErrorBoundary>{componentPreviews[component.id]![i]!()}</ErrorBoundary>
                  </div>
                )}
                <CodeBlock code={ex.code} language="tsx" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Basic Usage</h2>
        {componentPreviews[component.id]?.[0] && (
          <div className="mb-3 rounded-lg border bg-muted/30 p-4">
            <ErrorBoundary>{componentPreviews[component.id]![0]!()}</ErrorBoundary>
          </div>
        )}
        <CodeBlock code={component.usage} language="tsx" />
      </section>

      {sourceCode && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Source Code</h2>
          <p className="mb-3 text-sm text-muted-foreground">
            The full implementation from{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
              components/ui/{component.id}.tsx
            </code>
            .
          </p>
          <div className="group relative overflow-hidden rounded-lg border border-gray-800 bg-[#1e1e2e]">
            <button
              onClick={handleCopy}
              className="absolute right-2 top-2 z-10 flex size-7 items-center justify-center rounded-md opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white/10"
              title="Copy source code"
            >
              {copied ? (
                <Check className="size-3.5 text-green-400" />
              ) : (
                <Copy className="size-3.5 text-gray-400" />
              )}
            </button>
            <pre className="max-h-80 overflow-y-auto overflow-x-auto p-4 pt-8 text-sm text-gray-100">
              <code>{sourceCode}</code>
            </pre>
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">API</h2>
        <div className="space-y-8">
          {propGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{group.title}</h3>
              {group.props.length > 0 ? (
                <div className="overflow-hidden rounded-lg border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[140px]">Prop</TableHead>
                        <TableHead className="w-[200px]">Type</TableHead>
                        <TableHead className="w-[100px]">Default</TableHead>
                        <TableHead>Description</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {group.props.map((prop) => (
                        <TableRow key={prop.name}>
                          <TableCell className="font-mono text-sm font-medium">
                            {prop.name}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {prop.type}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground">
                            {prop.default}
                          </TableCell>
                          <TableCell className="text-sm">{prop.description}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">This component accepts no props.</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {component.useCases.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Use Cases</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {component.useCases.map((uc) => (
              <li key={uc} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {component.tips.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Tips</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {component.tips.map((tip) => (
              <div key={tip.title} className="rounded-lg border p-4">
                <h4 className="mb-1 text-sm font-semibold">{tip.title}</h4>
                <p className="text-sm text-muted-foreground">{tip.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {component.dependencies.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Dependencies</h2>
          <div className="flex flex-wrap gap-2">
            {component.dependencies.map((dep) => (
              <Badge key={dep} variant="secondary">
                {dep}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
