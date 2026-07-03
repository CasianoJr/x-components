"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Text,
  FileInput,
  Table,
  Bell,
  LayoutDashboard,
  BarChart3,
  Sparkles,
  ShoppingCart,
  Navigation,
  Type,
  Code,
  Map,
  Accessibility,
  Settings,
  FileCode,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CodeBlock } from "@/components/ui/code-block"
import { componentRegistry, categoryGroups } from "@/lib/component-data"

const iconMap: Record<string, typeof Text> = {
  Text,
  FileInput,
  Table,
  Bell,
  LayoutDashboard,
  BarChart3,
  Sparkles,
  ShoppingCart,
  Navigation,
}

const extraCategories = [
  { name: "Navigation", icon: Navigation, href: "/components?category=navigation" },
  { name: "Typography", icon: Type, href: "/components?category=typography" },
  { name: "Animations", icon: Sparkles, href: "/animations" },
  { name: "Custom Hooks", icon: Code, href: "/custom-hooks" },
  { name: "Roadmap", icon: Map, href: "/roadmap" },
]

const features = [
  {
    title: "Accessible",
    description:
      "All components follow WAI-ARIA standards. Keyboard navigable, screen-reader friendly.",
    icon: Accessibility,
  },
  {
    title: "Customizable",
    description:
      "Every component uses Tailwind CSS. Override styles with className or theme variables.",
    icon: Settings,
  },
  {
    title: "Fully Typed",
    description:
      "Full TypeScript support with exported interfaces and generic types for every component.",
    icon: FileCode,
  },
]

const footerLinks = [
  { href: "/components", label: "Components" },
  { href: "/custom-hooks", label: "Custom Hooks" },
  { href: "/animations", label: "Animations" },
  { href: "/react-basics", label: "React Basics" },
  { href: "/roadmap", label: "Roadmap" },
]

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b px-4 py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              x-components
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
              A collection of production-ready React components built with{" "}
              <span className="font-semibold text-foreground">shadcn/ui</span>,{" "}
              <span className="font-semibold text-foreground">Radix Primitives</span>, and{" "}
              <span className="font-semibold text-foreground">Tailwind CSS</span>. Fully accessible,
              customizable, and typed.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/components">
                <Button size="lg" className="group gap-2">
                  Browse Components
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/react-basics">
                <Button variant="outline" size="lg">
                  React API Docs
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-6 text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {componentRegistry.length}+ Components
          </span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Radix-based</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Accessible</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>Customizable</span>
          <span className="hidden sm:inline">&middot;</span>
          <span>{categoryGroups.length} Categories</span>
        </div>
      </section>

      {/* Category Grid */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-2xl font-bold">Browse by Category</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categoryGroups.map((group) => {
              const Icon = iconMap[group.icon] || LayoutDashboard
              return (
                <Link key={group.name} href={`/components?category=${group.name.toLowerCase()}`}>
                  <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-md">
                    <CardContent className="flex items-center gap-4 p-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {group.components.length} components
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
            {extraCategories.map((cat) => {
              const Icon = cat.icon
              return (
                <Link key={cat.name} href={cat.href}>
                  <Card className="group h-full transition-all hover:border-primary/50 hover:shadow-md">
                    <CardContent className="flex items-center gap-4 p-5">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{cat.name}</h3>
                        <p className="text-sm text-muted-foreground">Explore now</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted/50 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-center text-2xl font-bold">Why x-components?</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <feature.icon className="size-6" />
                    </div>
                    <h3 className="mb-2 font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 text-2xl font-bold">Quick Start</h2>
          <p className="mb-6 text-muted-foreground">Import any component and start building:</p>
          <CodeBlock
            language="tsx"
            code={`import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useClipboard } from "@/hooks/use-clipboard"

export function MyComponent() {
  const { copy, copied } = useClipboard()

  return (
    <Card>
      <CardContent className="p-6">
        <Button onClick={() => copy("Hello!")}>
          {copied ? "Copied!" : "Copy text"}
        </Button>
      </CardContent>
    </Card>
  )
}`}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground">
            x-components &mdash; Built with Next.js, Radix UI, and Tailwind CSS
          </p>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
