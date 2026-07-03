"use client"

import { useState, useCallback } from "react"
import {
  Check,
  Copy,
  Settings,
  HelpCircle,
  Smartphone,
  Bell,
  Shield,
  Palette,
  ChevronRight,
} from "lucide-react"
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
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

const accordionProps = [
  {
    name: "type",
    type: '"single" | "multiple"',
    default: '"multiple"',
    description: "Whether one or multiple items can be open at once.",
  },
  {
    name: "collapsible",
    type: "boolean",
    default: "true",
    description: "Whether the opened item can be collapsed.",
  },
  {
    name: "value",
    type: "string | string[]",
    default: "—",
    description: "Controlled open value(s).",
  },
  {
    name: "defaultValue",
    type: "string | string[]",
    default: "—",
    description: "Initial open value(s).",
  },
  {
    name: "onValueChange",
    type: "(value) => void",
    default: "—",
    description: "Callback when open value changes.",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: "Disables all accordion items.",
  },
  {
    name: "asChild",
    type: "boolean",
    default: "false",
    description: "Merge props onto the child element.",
  },
]

const itemProps = [
  {
    name: "value",
    type: "string",
    default: "—",
    description: "Unique identifier for the item (required).",
  },
  {
    name: "disabled",
    type: "boolean",
    default: "false",
    description: "Prevents the item from opening.",
  },
  {
    name: "asChild",
    type: "boolean",
    default: "false",
    description: "Merge props onto the child element.",
  },
]

const triggerProps = [
  {
    name: "asChild",
    type: "boolean",
    default: "false",
    description: "Merge props onto the child element.",
  },
]

const contentProps = [
  {
    name: "forceMount",
    type: "boolean",
    default: "false",
    description: "Force mount content even when collapsed.",
  },
  {
    name: "asChild",
    type: "boolean",
    default: "false",
    description: "Merge props onto the child element.",
  },
]

const usage = `import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section 1</AccordionTrigger>
    <AccordionContent>Content 1</AccordionContent>
  </AccordionItem>
</Accordion>`

function ControlledPreview() {
  const [value, setValue] = useState("item-1")
  return (
    <Accordion value={value} onValueChange={setValue} type="single" className="w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>First Section</AccordionTrigger>
        <AccordionContent>Content A</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Second Section</AccordionTrigger>
        <AccordionContent>Content B</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function FAQPreview() {
  return (
    <div className="rounded-lg p-4">
      <div className="mb-3 flex items-center gap-2">
        <HelpCircle className="size-4 text-muted-foreground" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Frequently Asked Questions
        </span>
      </div>
      <Accordion type="single" collapsible className="w-full rounded-md">
        <AccordionItem value="faq-1">
          <AccordionTrigger className="px-4 text-sm">What is x-components?</AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            A React component library with 175+ accessible, customizable components built on Radix
            UI and shadcn/ui conventions.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-2">
          <AccordionTrigger className="px-4 text-sm">How do I install it?</AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            Run{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">npm install x-components</code>{" "}
            and import components directly.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq-3">
          <AccordionTrigger className="px-4 text-sm">Is it accessible?</AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            Yes. Every component follows WAI-ARIA standards and works with screen readers and
            keyboard navigation.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

function SettingsPreview() {
  return (
    <div className="rounded-lg p-4">
      <div className="mb-3 flex items-center gap-2">
        <Settings className="size-4 text-muted-foreground" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Settings
        </span>
      </div>
      <Accordion type="multiple" defaultValue={["notifications"]} className="w-full rounded-md">
        <AccordionItem value="notifications">
          <AccordionTrigger className="px-4 text-sm">
            <div className="flex items-center gap-2">
              <Bell className="size-3.5" />
              <span>Notifications</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            Configure email and push notification preferences for account activity.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="privacy">
          <AccordionTrigger className="px-4 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="size-3.5" />
              <span>Privacy</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            Manage data sharing, cookie consent, and account visibility settings.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="appearance">
          <AccordionTrigger className="px-4 text-sm">
            <div className="flex items-center gap-2">
              <Palette className="size-3.5" />
              <span>Appearance</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
            Customize the theme, layout density, and color scheme preferences.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

function MobileNavPreview() {
  return (
    <div className="rounded-lg p-4">
      <div className="mb-3 flex items-center gap-2">
        <Smartphone className="size-4 text-muted-foreground" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Mobile Navigation
        </span>
      </div>
      <Accordion type="single" collapsible className="w-full rounded-md">
        <AccordionItem value="products">
          <AccordionTrigger className="px-4 text-sm">
            <div className="flex items-center gap-2">
              <ChevronRight className="size-3" />
              <span>Products</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-1 px-4 pb-3">
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Overview
            </a>
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Pricing
            </a>
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Integrations
            </a>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="resources">
          <AccordionTrigger className="px-4 text-sm">
            <div className="flex items-center gap-2">
              <ChevronRight className="size-3" />
              <span>Resources</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-1 px-4 pb-3">
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Documentation
            </a>
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              API Reference
            </a>
            <a
              href="#"
              className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Community
            </a>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const examples = [
  {
    title: "Single-select FAQ",
    description:
      "A FAQ section where only one question opens at a time with a polished gradient header.",
    code: `<Accordion type="single" collapsible className="w-full rounded-md">
  <AccordionItem value="faq-1">
    <AccordionTrigger className="px-4 text-sm">
      What is x-components?
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      A React component library with 175+ accessible, customizable components
      built on Radix UI and shadcn/ui conventions.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="faq-2">
    <AccordionTrigger className="px-4 text-sm">
      How do I install it?
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      Run{' '}
      <code className="rounded bg-muted px-1 py-0.5 text-xs">
        npm install x-components
      </code>{' '}
      and import components directly.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="faq-3">
    <AccordionTrigger className="px-4 text-sm">
      Is it accessible?
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      Yes. Every component follows WAI-ARIA standards and works with screen
      readers and keyboard navigation.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    preview: <FAQPreview />,
  },
  {
    title: "Settings panel with icons",
    description:
      "Multiple sections open simultaneously for a settings page with icon-enhanced triggers.",
    code: `<Accordion
  type="multiple"
  defaultValue={["notifications"]}
  className="w-full rounded-md"
>
  <AccordionItem value="notifications">
    <AccordionTrigger className="px-4 text-sm">
      <div className="flex items-center gap-2">
        <Bell className="size-3.5" />
        <span>Notifications</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      Configure email and push notification preferences for account activity.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="privacy">
    <AccordionTrigger className="px-4 text-sm">
      <div className="flex items-center gap-2">
        <Shield className="size-3.5" />
        <span>Privacy</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      Manage data sharing, cookie consent, and account visibility settings.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="appearance">
    <AccordionTrigger className="px-4 text-sm">
      <div className="flex items-center gap-2">
        <Palette className="size-3.5" />
        <span>Appearance</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-4 pb-3 text-sm text-muted-foreground">
      Customize the theme, layout density, and color scheme preferences.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    preview: <SettingsPreview />,
  },
  {
    title: "Controlled accordion",
    description: "Manually control which item is open with React state.",
    code: `const [value, setValue] = useState("item-1")

return (
  <Accordion
    value={value}
    onValueChange={setValue}
    type="single"
    className="w-full"
  >
    <AccordionItem value="item-1">
      <AccordionTrigger>First Section</AccordionTrigger>
      <AccordionContent>Content A</AccordionContent>
    </AccordionItem>
    <AccordionItem value="item-2">
      <AccordionTrigger>Second Section</AccordionTrigger>
      <AccordionContent>Content B</AccordionContent>
    </AccordionItem>
  </Accordion>
)`,
    preview: <ControlledPreview />,
  },
  {
    title: "Mobile navigation menu",
    description: "A nested mobile nav drawer using accordions for collapsible menu groups.",
    code: `<Accordion type="single" collapsible className="w-full rounded-md">
  <AccordionItem value="products">
    <AccordionTrigger className="px-4 text-sm">
      <div className="flex items-center gap-2">
        <ChevronRight className="size-3" />
        <span>Products</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="space-y-1 px-4 pb-3">
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        Overview
      </a>
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        Pricing
      </a>
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        Integrations
      </a>
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="resources">
    <AccordionTrigger className="px-4 text-sm">
      <div className="flex items-center gap-2">
        <ChevronRight className="size-3" />
        <span>Resources</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="space-y-1 px-4 pb-3">
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        Documentation
      </a>
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        API Reference
      </a>
      <a
        href="#"
        className="block rounded px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        Community
      </a>
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
    preview: <MobileNavPreview />,
  },
]

const useCases = [
  "FAQ sections with single-select behavior for clean Q&A pages",
  "Settings panels with categorized groups (notifications, privacy, appearance)",
  "Documentation navigation and collapsible sidebar menus",
  "Mobile nav drawers where sections expand on tap",
  "Product/service feature lists with expandable descriptions",
  "Step-by-step guides or onboarding checklists",
  "Filter panels on e-commerce or search pages",
  "Accordion-style tables of contents for long-form content",
]

const tips = [
  {
    title: "Nested accordions",
    body: "Avoid nesting accordions for accessibility reasons. Use tree or tabs instead.",
  },
  {
    title: "Icons in triggers",
    body: "Adding icons to AccordionTrigger improves scanability. Use Lucide icons consistent with the section context.",
  },
  {
    title: "Performance",
    body: "AccordionContent uses CSS animations for enter/exit. For large content, consider virtualizing or lazy-loading.",
  },
]

interface AccordionClientPageProps {
  sourceCode: string
}

export function AccordionClientPage({ sourceCode }: AccordionClientPageProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(sourceCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }, [sourceCode])

  return (
    <div className="mx-auto max-w-4xl px-6 py-8 bg-white min-h-screen">
      <div className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="text-xs">
            Layout
          </Badge>
          <Badge variant="secondary" className="text-xs">
            Radix
          </Badge>
        </div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight">Accordion</h1>
        <p className="text-lg text-muted-foreground">
          A vertically stacked set of interactive headings that each reveal an associated section of
          content. Built on{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">@radix-ui/react-accordion</code>.
        </p>
      </div>

      <Separator className="mb-8" />

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Real-World Examples</h2>
        <div className="space-y-8">
          {examples.map((ex, i) => (
            <div key={i}>
              <h3 className="mb-1 text-sm font-semibold">
                {i + 1}. {ex.title}
              </h3>
              <p className="mb-2 text-sm text-muted-foreground">{ex.description}</p>
              <div className="mb-3 rounded-lg border bg-muted/30 p-4">
                <ErrorBoundary>{ex.preview}</ErrorBoundary>
              </div>
              <CodeBlock code={ex.code} language="tsx" />
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Basic Usage</h2>
        <CodeBlock code={usage} language="tsx" />
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Source Code</h2>
        <p className="mb-3 text-sm text-muted-foreground">
          The full implementation from{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs font-mono">
            components/ui/accordion.tsx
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

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">API</h2>
        <div className="space-y-8">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Accordion (Root)</h3>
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
                  {accordionProps.map((prop) => (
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
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">AccordionItem</h3>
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
                  {itemProps.map((prop) => (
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
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">AccordionTrigger</h3>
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
                  {triggerProps.map((prop) => (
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
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">AccordionContent</h3>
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
                  {contentProps.map((prop) => (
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
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Use Cases</h2>
        <ul className="grid gap-2 sm:grid-cols-2">
          {useCases.map((uc) => (
            <li key={uc} className="flex items-start gap-2 text-sm">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{uc}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Tips</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {tips.map((tip) => (
            <div key={tip.title} className="rounded-lg border p-4">
              <h4 className="mb-1 text-sm font-semibold">{tip.title}</h4>
              <p className="text-sm text-muted-foreground">{tip.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-xl font-semibold">Dependencies</h2>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">@radix-ui/react-accordion</Badge>
        </div>
      </section>
    </div>
  )
}
