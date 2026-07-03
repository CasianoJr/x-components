"use client"

import { notFound } from "next/navigation"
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
import { getCustomHookById, type CustomHookEntry } from "./hooks-data"

interface CustomHookDocPageProps {
  id: string
}

function ParamsTable({ params }: { params: CustomHookEntry["params"] }) {
  if (params.length === 0) return null
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[180px]">Parameter</TableHead>
            <TableHead className="w-[200px]">Type</TableHead>
            <TableHead>Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {params.map((p) => (
            <TableRow key={p.name}>
              <TableCell className="font-mono text-sm font-medium">{p.name}</TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{p.type}</TableCell>
              <TableCell className="text-sm">{p.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function DetailPage({ entry }: { entry: CustomHookEntry }) {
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

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Signature</h2>
        <div className="overflow-hidden rounded-lg border bg-muted p-4">
          <code className="text-sm">{entry.signature}</code>
        </div>
      </section>

      {entry.params.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">Parameters</h2>
          <ParamsTable params={entry.params} />
        </section>
      )}

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Returns</h2>
        <div className="overflow-hidden rounded-lg border bg-muted p-4">
          <code className="text-sm">{entry.returns}</code>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Usage</h2>
        <p className="mb-3 text-sm text-muted-foreground">{entry.usage}</p>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold">Examples</h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-sm font-semibold">Basic Example</h3>
            <CodeBlock code={entry.example} language="tsx" />
          </div>
          {entry.examples.map((ex, i) => (
            <div key={i}>
              <h3 className="mb-2 text-sm font-semibold">Example {i + 2}</h3>
              <CodeBlock code={ex} language="tsx" />
            </div>
          ))}
        </div>
      </section>

      {entry.notes.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-xl font-semibold">Notes</h2>
          <ul className="space-y-2">
            {entry.notes.map((note) => (
              <li key={note} className="flex items-start gap-2 text-sm">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export function CustomHookDoc({ id }: CustomHookDocPageProps) {
  const entry = getCustomHookById(id)
  if (!entry) notFound()
  return <DetailPage entry={entry} />
}
