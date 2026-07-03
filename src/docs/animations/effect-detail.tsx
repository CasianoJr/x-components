"use client"

import { notFound } from "next/navigation"
import Link from "next/link"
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
import { getAnimationById, getAnimationsByCategory } from "./animations-data"
import { cn } from "@/lib/utils"

interface EffectDocProps {
  id: string
}

export function EffectDoc({ id }: EffectDocProps) {
  const entry = getAnimationById(id)
  if (!entry) notFound()

  const groups = getAnimationsByCategory()
  const categoryItems = groups[entry.category] ?? []

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <div className="mb-6">
        <div className="mb-3 flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            {entry.category}
          </Badge>
        </div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight">{entry.name}</h1>
        <p className="text-lg text-muted-foreground">{entry.description}</p>
      </div>

      <Separator className="mb-8" />

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">API</h2>
        {entry.props.length > 0 ? (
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
                {entry.props.map((prop) => (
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
        <CodeBlock code={entry.usage} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Real-World Examples</h2>
        <div className="space-y-6">
          {entry.examples.map((ex, i) => (
            <div key={i}>
              <h3 className="mb-1 text-sm font-semibold">
                {i + 1}. {ex.title}
              </h3>
              <p className="mb-2 text-sm text-muted-foreground">{ex.description}</p>
              <CodeBlock code={ex.code} language="tsx" />
            </div>
          ))}
        </div>
      </section>

      {entry.useCases.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Use Cases</h2>
          <ul className="space-y-2">
            {entry.useCases.map((uc) => (
              <li key={uc} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {entry.tips.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Tips</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {entry.tips.map((tip) => (
              <div key={tip.title} className="rounded-lg border p-4">
                <h4 className="mb-1 text-sm font-semibold">{tip.title}</h4>
                <p className="text-sm text-muted-foreground">{tip.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {entry.dependencies.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold">Dependencies</h2>
          <div className="flex flex-wrap gap-2">
            {entry.dependencies.map((dep) => (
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
          Other {entry.category} Effects
        </h3>
        <div className="flex flex-wrap gap-2">
          {categoryItems.map((c) => (
            <Link
              key={c.id}
              href={`/animations/${c.id}`}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                c.id === id ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80",
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
