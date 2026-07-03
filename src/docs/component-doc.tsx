"use client"

import { notFound } from "next/navigation"
import { motion } from "framer-motion"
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
import { getComponentById, getComponentsByCategory } from "@/lib/component-data"
import { cn } from "@/lib/utils"
import { componentPreviews } from "./component-previews"

interface ComponentDocProps {
  id: string
}

export function ComponentDoc({ id }: ComponentDocProps) {
  const component = getComponentById(id)

  if (!component) {
    notFound()
  }

  const groups = getComponentsByCategory()
  const categoryComponents = groups[component.category] ?? []

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-4xl px-6 py-8"
    >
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

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">API</h2>
        {component.props.length > 0 ? (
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
                {component.props.map((prop) => (
                  <TableRow key={prop.name}>
                    <TableCell className="font-mono text-sm font-medium">{prop.name}</TableCell>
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
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Basic Usage</h2>
        {componentPreviews[component.id]?.[0] && (
          <div className="mb-3 rounded-lg border bg-card p-4">
            {componentPreviews[component.id]![0]!()}
          </div>
        )}
        <CodeBlock code={component.usage} language="tsx" />
      </section>

      {component.examples.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Real-World Examples</h2>
          <div className="space-y-6">
            {component.examples.map((ex, i) => (
              <div key={i}>
                <h3 className="mb-1 text-sm font-semibold">
                  {i + 1}. {ex.title}
                </h3>
                <p className="mb-2 text-sm text-muted-foreground">{ex.description}</p>
                {componentPreviews[component.id]?.[i] && (
                  <div className="mb-3 rounded-lg border bg-card p-4">
                    {componentPreviews[component.id]![i]!()}
                  </div>
                )}
                <CodeBlock code={ex.code} language="tsx" />
              </div>
            ))}
          </div>
        </section>
      )}

      {component.useCases.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Use Cases</h2>
          <ul className="space-y-2">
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
          <div className="grid gap-4 sm:grid-cols-2">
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

      <Separator className="mb-6" />

      <section>
        <h3 className="mb-3 text-sm font-semibold text-muted-foreground">
          Other {component.category} Components
        </h3>
        <div className="flex flex-wrap gap-2">
          {categoryComponents.map((c) => (
            <a
              key={c.id}
              href={`/components/${c.id}`}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                c.id === id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80",
              )}
            >
              {c.name}
            </a>
          ))}
        </div>
      </section>
    </motion.div>
  )
}
