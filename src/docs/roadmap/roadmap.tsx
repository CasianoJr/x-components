"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, Circle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface RoadmapItem {
  title: string
  description: string
  items: string[]
  resources: string[]
  icon?: string
}

interface RoadmapTier {
  tier: number
  title: string
  description: string
  color: string
  items: RoadmapItem[]
}

const roadmapData: RoadmapTier[] = [
  {
    tier: 1,
    title: "Internet & Web Fundamentals",
    description: "Understand how the web works before writing code.",
    color: "from-blue-500 to-cyan-500",
    items: [
      {
        title: "How the Internet Works",
        description: "DNS, HTTP/HTTPS, TCP/IP, browsers, and hosting.",
        items: ["DNS lookup & domain resolution", "HTTP request/response cycle", "Client-server architecture", "Browser rendering engine"],
        resources: ["MDN: How the Web Works", "High-Performance Browser Networking"],
      },
      {
        title: "Basic Tools",
        description: "Essential developer tools and workflow.",
        items: ["Browser DevTools (Elements, Network, Console)", "Code editor (VS Code) setup", "Terminal basics", "Package managers (npm/pnpm)"],
        resources: ["VS Code docs", "npm documentation"],
      },
    ],
  },
  {
    tier: 2,
    title: "HTML & CSS",
    description: "Structure and style the web with semantic markup and modern CSS.",
    color: "from-orange-500 to-red-500",
    items: [
      {
        title: "HTML Foundations",
        description: "Semantic HTML5 elements, forms, tables, and accessibility.",
        items: ["Semantic elements (header, nav, main, article)", "Forms, inputs, and validation", "Tables and structured data", "ARIA attributes and accessibility basics"],
        resources: ["MDN HTML Guide", "HTML Living Standard"],
      },
      {
        title: "CSS Fundamentals",
        description: "Selectors, box model, flexbox, grid, and responsive design.",
        items: ["CSS selectors and specificity", "Box model and positioning", "Flexbox and CSS Grid", "Media queries and responsive design"],
        resources: ["CSS Tricks Guide", "Grid by Example"],
      },
      {
        title: "Modern CSS",
        description: "Custom properties, animations, and pre/post-processors.",
        items: ["CSS custom properties (variables)", "Transitions and keyframe animations", "Tailwind CSS utility-first approach", "SASS/SCSS basics"],
        resources: ["Tailwind CSS Docs", "CSS Animation Guide"],
      },
    ],
  },
  {
    tier: 3,
    title: "JavaScript Core",
    description: "Master the language that powers the web.",
    color: "from-yellow-500 to-amber-600",
    items: [
      {
        title: "Language Basics",
        description: "Types, functions, scope, closures, and ES6+ features.",
        items: ["Data types, operators, and type coercion", "Functions, arrow functions, and closures", "Scope, hoisting, and the event loop", "ES6+ features (destructuring, spread, modules)"],
        resources: ["MDN JavaScript Guide", "JavaScript.info"],
      },
      {
        title: "DOM Manipulation",
        description: "Selecting, creating, and modifying DOM elements.",
        items: ["Query selectors and traversal", "Event handling and delegation", "Creating and removing elements", "Form handling and validation"],
        resources: ["MDN DOM API", "Vanilla JS Toolkit"],
      },
      {
        title: "Async JavaScript",
        description: "Promises, async/await, and working with APIs.",
        items: ["Callbacks and callback hell", "Promises and chaining", "Async/await syntax", "Fetch API and error handling"],
        resources: ["MDN Async Guide", "JavaScript Promises Explained"],
      },
    ],
  },
  {
    tier: 4,
    title: "Version Control & Collaboration",
    description: "Git, GitHub, and team workflows.",
    color: "from-gray-600 to-gray-900",
    items: [
      {
        title: "Git Basics",
        description: "Local version control with commits, branches, and merges.",
        items: ["Init, add, commit workflow", "Branching and merging strategies", "Rebasing and resolving conflicts", "Stashing and resetting"],
        resources: ["Pro Git Book", "GitHub Git Guides"],
      },
      {
        title: "GitHub & Collaboration",
        description: "Pull requests, code review, and CI/CD.",
        items: ["Pull requests and code review", "GitHub Actions basics", "Project boards and issues", "Open source contributions"],
        resources: ["GitHub Skills", "How to Contribute to Open Source"],
      },
    ],
  },
  {
    tier: 5,
    title: "Framework & Ecosystem",
    description: "Modern frontend frameworks and tooling.",
    color: "from-green-500 to-emerald-600",
    items: [
      {
        title: "React",
        description: "Components, hooks, state management, and routing.",
        items: ["Components, JSX, and props", "useState, useEffect, and custom hooks", "React Router and navigation", "State management (Context, Zustand, Redux)"],
        resources: ["React Docs", "React Router Docs"],
      },
      {
        title: "Next.js & Full-Stack",
        description: "SSR, SSG, API routes, and deployment.",
        items: ["Pages and App Router", "Server Components and data fetching", "API routes and middleware", "Deployment to Vercel"],
        resources: ["Next.js Docs", "Vercel Docs"],
      },
      {
        title: "Tooling & Build",
        description: "Bundlers, linters, formatters, and testing.",
        items: ["Vite vs webpack vs turbopack", "ESLint and Prettier setup", "Vitest and Testing Library", "TypeScript fundamentals"],
        resources: ["Vite Guide", "Vitest Docs"],
      },
    ],
  },
  {
    tier: 6,
    title: "Styling & Design Systems",
    description: "Tailwind, shadcn/ui, and component-driven design.",
    color: "from-purple-500 to-violet-600",
    items: [
      {
        title: "Tailwind CSS",
        description: "Utility-first CSS framework for rapid UI development.",
        items: ["Utility classes and responsive prefixes", "Tailwind config and custom theme", "Plugins and variants", "Performance optimization"],
        resources: ["Tailwind CSS Docs", "Tailwind UI"],
      },
      {
        title: "shadcn/ui & Radix",
        description: "Accessible, unstyled primitives and component collections.",
        items: ["shadcn/ui component patterns", "Radix Primitives overview", "Composition and customization", "Dark mode with next-themes"],
        resources: ["shadcn/ui Docs", "Radix Primitives"],
      },
      {
        title: "Design Systems",
        description: "Building consistent, scalable design across products.",
        items: ["Design tokens and CSS custom properties", "Component documentation with Storybook", "Accessibility-first design", "Responsive and mobile-first patterns"],
        resources: ["Storybook Docs", "Awesome Design Systems"],
      },
    ],
  },
  {
    tier: 7,
    title: "Testing & Quality",
    description: "Ensure your code works correctly and stays maintainable.",
    color: "from-red-500 to-pink-600",
    items: [
      {
        title: "Unit & Integration Testing",
        description: "Testing components, hooks, and utilities.",
        items: ["Vitest setup and configuration", "Testing React components with Testing Library", "Mocking API calls and modules", "Testing hooks and custom utilities"],
        resources: ["Testing Library Docs", "Vitest Docs"],
      },
      {
        title: "E2E & Visual Testing",
        description: "End-to-end and visual regression testing.",
        items: ["Playwright for E2E testing", "Visual regression testing", "CI pipeline integration", "Accessibility testing with axe"],
        resources: ["Playwright Docs", "Axe Core Docs"],
      },
    ],
  },
  {
    tier: 8,
    title: "Performance & Production",
    description: "Optimize, deploy, and monitor production applications.",
    color: "from-sky-500 to-indigo-600",
    items: [
      {
        title: "Web Performance",
        description: "Lighthouse, Core Web Vitals, and optimization techniques.",
        items: ["Lighthouse audits and Core Web Vitals", "Code splitting and lazy loading", "Image optimization and CDNs", "Bundle analysis with next/bundle-analyzer"],
        resources: ["Web Vitals Guide", "Next.js Performance Docs"],
      },
      {
        title: "Production Readiness",
        description: "Error monitoring, analytics, and security.",
        items: ["Error tracking with Sentry", "Analytics with PostHog or GA4", "Security headers and CSP", "Monitoring and alerting"],
        resources: ["Sentry Docs", "Web Security Checklist"],
      },
      {
        title: "Deployment & DevOps",
        description: "CI/CD pipelines, Docker, and cloud infrastructure.",
        items: ["Vercel and Netlify deployment", "Docker containerization", "Environment variables and secrets", "CI/CD with GitHub Actions"],
        resources: ["Vercel Docs", "Docker for Frontend Devs"],
      },
    ],
  },
]

const tierProgress: Record<string, boolean> = {
  "Internet & Web Fundamentals": false,
  "HTML & CSS": false,
  "JavaScript Core": false,
  "Version Control & Collaboration": false,
  "Framework & Ecosystem": false,
  "Styling & Design Systems": false,
  "Testing & Quality": false,
  "Performance & Production": false,
}

export function RoadmapPage() {
  const [completed, setCompleted] = useState<Record<string, boolean>>(tierProgress)
  const [expandedTier, setExpandedTier] = useState<number | null>(1)

  const toggleTier = (tier: number) => {
    setExpandedTier(expandedTier === tier ? null : tier)
  }

  const toggleCompleted = (tierTitle: string) => {
    setCompleted((prev) => ({ ...prev, [tierTitle]: !prev[tierTitle] }))
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight">Frontend Learning Roadmap</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          A comprehensive path from Internet basics to production-ready frontend development.
          Click each tier to explore topics, click the checkbox to track your progress.
        </p>
      </div>

      <div className="relative">
        {/* Progress bar */}
        <div className="mb-8 rounded-lg border bg-muted/50 p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium">Overall Progress</span>
            <span>{Object.values(completed).filter(Boolean).length} / {Object.keys(completed).length} tiers</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted-foreground/20">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60"
              initial={{ width: 0 }}
              animate={{ width: `${(Object.values(completed).filter(Boolean).length / Object.keys(completed).length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-4">
          {roadmapData.map((tier, index) => {
            const isExpanded = expandedTier === tier.tier
            const isCompleted = completed[tier.title]

            return (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  className={cn(
                    "overflow-hidden transition-all",
                    isExpanded ? "shadow-md" : "hover:shadow-sm",
                  )}
                >
                  <Collapsible open={isExpanded} onOpenChange={() => toggleTier(tier.tier)}>
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center gap-4 p-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleCompleted(tier.title)
                          }}
                          className="shrink-0"
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="size-5 text-green-500" />
                          ) : (
                            <Circle className="size-5 text-muted-foreground" />
                          )}
                        </button>
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br shadow-sm ${tier.color}`}>
                          <span className="text-sm font-bold text-white">0{tier.tier}</span>
                        </div>
                        <div className="flex-1 text-left">
                          <h2 className="text-lg font-semibold">{tier.title}</h2>
                          <p className="text-sm text-muted-foreground">{tier.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {tier.items.length} topic{tier.items.length > 1 ? "s" : ""}
                          </Badge>
                          <ChevronDown
                            className={cn(
                              "size-4 shrink-0 text-muted-foreground transition-transform",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </div>
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent>
                      <div className="border-t px-4 py-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {tier.items.map((item) => (
                            <Card key={item.title} className="p-4">
                              <h3 className="mb-1 text-sm font-semibold">{item.title}</h3>
                              <p className="mb-3 text-xs text-muted-foreground">{item.description}</p>
                              <ul className="mb-3 space-y-1">
                                {item.items.map((subItem) => (
                                  <li key={subItem} className="flex items-start gap-1.5 text-xs text-muted-foreground">
                                    <span className="mt-1 size-1 shrink-0 rounded-full bg-primary/60" />
                                    <span>{subItem}</span>
                                  </li>
                                ))}
                              </ul>
                              {item.resources.length > 0 && (
                                <div>
                                  <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                                    Resources
                                  </span>
                                  <ul className="mt-1 space-y-0.5">
                                    {item.resources.map((r) => (
                                      <li key={r} className="text-[11px] text-muted-foreground/80">
                                        {r}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </Card>
                          ))}
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
