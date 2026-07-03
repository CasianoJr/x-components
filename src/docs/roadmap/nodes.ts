import type { Node } from "@xyflow/react"

const tierData: { id: string; label: string; color: string; tier: number }[] = [
  {
    id: "tier-1",
    label: "Internet & Web Fundamentals",
    color: "from-blue-500 to-cyan-500",
    tier: 1,
  },
  { id: "tier-2", label: "HTML & CSS", color: "from-orange-500 to-red-500", tier: 2 },
  { id: "tier-3", label: "JavaScript Core", color: "from-yellow-500 to-amber-600", tier: 3 },
  {
    id: "tier-4",
    label: "Version Control & Collaboration",
    color: "from-gray-600 to-gray-900",
    tier: 4,
  },
  { id: "tier-5", label: "Framework & Ecosystem", color: "from-green-500 to-emerald-600", tier: 5 },
  {
    id: "tier-6",
    label: "Styling & Design Systems",
    color: "from-purple-500 to-violet-600",
    tier: 6,
  },
  { id: "tier-7", label: "Testing & Quality", color: "from-red-500 to-pink-600", tier: 7 },
  { id: "tier-8", label: "Performance & Production", color: "from-sky-500 to-indigo-600", tier: 8 },
]

interface TopicDef {
  id: string
  label: string
  description: string
  tier: number
  xIndex: number
}

const topicDefs: TopicDef[] = [
  {
    id: "how-internet-works",
    label: "How the Internet Works",
    description: "DNS, HTTP/HTTPS, TCP/IP, browsers, and hosting.",
    tier: 1,
    xIndex: 0,
  },
  {
    id: "basic-tools",
    label: "Basic Tools",
    description: "Essential developer tools and workflow.",
    tier: 1,
    xIndex: 1,
  },
  {
    id: "html-foundations",
    label: "HTML Foundations",
    description: "Semantic HTML5 elements, forms, tables, and accessibility.",
    tier: 2,
    xIndex: 0,
  },
  {
    id: "css-fundamentals",
    label: "CSS Fundamentals",
    description: "Selectors, box model, flexbox, grid, and responsive design.",
    tier: 2,
    xIndex: 1,
  },
  {
    id: "modern-css",
    label: "Modern CSS",
    description: "Custom properties, animations, and pre/post-processors.",
    tier: 2,
    xIndex: 2,
  },
  {
    id: "language-basics",
    label: "Language Basics",
    description: "Types, functions, scope, closures, and ES6+ features.",
    tier: 3,
    xIndex: 0,
  },
  {
    id: "dom-manipulation",
    label: "DOM Manipulation",
    description: "Selecting, creating, and modifying DOM elements.",
    tier: 3,
    xIndex: 1,
  },
  {
    id: "async-javascript",
    label: "Async JavaScript",
    description: "Promises, async/await, and working with APIs.",
    tier: 3,
    xIndex: 2,
  },
  {
    id: "git-basics",
    label: "Git Basics",
    description: "Local version control with commits, branches, and merges.",
    tier: 4,
    xIndex: 0,
  },
  {
    id: "github-collaboration",
    label: "GitHub & Collaboration",
    description: "Pull requests, code review, and CI/CD.",
    tier: 4,
    xIndex: 1,
  },
  {
    id: "react",
    label: "React",
    description: "Components, hooks, state management, and routing.",
    tier: 5,
    xIndex: 0,
  },
  {
    id: "nextjs-fullstack",
    label: "Next.js & Full-Stack",
    description: "SSR, SSG, API routes, and deployment.",
    tier: 5,
    xIndex: 1,
  },
  {
    id: "tooling-build",
    label: "Tooling & Build",
    description: "Bundlers, linters, formatters, and testing.",
    tier: 5,
    xIndex: 2,
  },
  {
    id: "tailwind-css",
    label: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid UI development.",
    tier: 6,
    xIndex: 0,
  },
  {
    id: "shadcn-ui-radix",
    label: "shadcn/ui & Radix",
    description: "Accessible, unstyled primitives and component collections.",
    tier: 6,
    xIndex: 1,
  },
  {
    id: "design-systems",
    label: "Design Systems",
    description: "Building consistent, scalable design across products.",
    tier: 6,
    xIndex: 2,
  },
  {
    id: "unit-integration-testing",
    label: "Unit & Integration Testing",
    description: "Testing components, hooks, and utilities.",
    tier: 7,
    xIndex: 0,
  },
  {
    id: "e2e-visual-testing",
    label: "E2E & Visual Testing",
    description: "End-to-end and visual regression testing.",
    tier: 7,
    xIndex: 1,
  },
  {
    id: "web-performance",
    label: "Web Performance",
    description: "Lighthouse, Core Web Vitals, and optimization techniques.",
    tier: 8,
    xIndex: 0,
  },
  {
    id: "production-readiness",
    label: "Production Readiness",
    description: "Error monitoring, analytics, and security.",
    tier: 8,
    xIndex: 1,
  },
  {
    id: "deployment-devops",
    label: "Deployment & DevOps",
    description: "CI/CD pipelines, Docker, and cloud infrastructure.",
    tier: 8,
    xIndex: 2,
  },
]

export const initialNodes: Node[] = [
  ...tierData.map((t) => ({
    id: t.id,
    type: "tier" as const,
    position: { x: 0, y: (t.tier - 1) * 200 },
    draggable: false,
    data: { label: t.label, color: t.color, tier: t.tier },
  })),
  ...topicDefs.map((t) => ({
    id: t.id,
    type: "topic" as const,
    position: { x: t.xIndex * 250, y: (t.tier - 1) * 200 + 80 },
    draggable: false,
    data: { label: t.label, description: t.description, tier: t.tier },
  })),
]
