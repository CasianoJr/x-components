import type { Edge } from "@xyflow/react"

export const initialEdges: Edge[] = [
  // Tier 1 → topics
  { id: "e-tier1-how", source: "tier-1", target: "how-internet-works", type: "smoothstep" },
  { id: "e-tier1-tools", source: "tier-1", target: "basic-tools", type: "smoothstep" },

  // Tier 2 → topics
  { id: "e-tier2-html", source: "tier-2", target: "html-foundations", type: "smoothstep" },
  { id: "e-tier2-css", source: "tier-2", target: "css-fundamentals", type: "smoothstep" },
  { id: "e-tier2-modern", source: "tier-2", target: "modern-css", type: "smoothstep" },

  // Tier 3 → topics
  { id: "e-tier3-lang", source: "tier-3", target: "language-basics", type: "smoothstep" },
  { id: "e-tier3-dom", source: "tier-3", target: "dom-manipulation", type: "smoothstep" },
  { id: "e-tier3-async", source: "tier-3", target: "async-javascript", type: "smoothstep" },

  // Tier 4 → topics
  { id: "e-tier4-git", source: "tier-4", target: "git-basics", type: "smoothstep" },
  { id: "e-tier4-gh", source: "tier-4", target: "github-collaboration", type: "smoothstep" },

  // Tier 5 → topics
  { id: "e-tier5-react", source: "tier-5", target: "react", type: "smoothstep" },
  { id: "e-tier5-next", source: "tier-5", target: "nextjs-fullstack", type: "smoothstep" },
  { id: "e-tier5-tool", source: "tier-5", target: "tooling-build", type: "smoothstep" },

  // Tier 6 → topics
  { id: "e-tier6-tw", source: "tier-6", target: "tailwind-css", type: "smoothstep" },
  { id: "e-tier6-shad", source: "tier-6", target: "shadcn-ui-radix", type: "smoothstep" },
  { id: "e-tier6-ds", source: "tier-6", target: "design-systems", type: "smoothstep" },

  // Tier 7 → topics
  { id: "e-tier7-unit", source: "tier-7", target: "unit-integration-testing", type: "smoothstep" },
  { id: "e-tier7-e2e", source: "tier-7", target: "e2e-visual-testing", type: "smoothstep" },

  // Tier 8 → topics
  { id: "e-tier8-perf", source: "tier-8", target: "web-performance", type: "smoothstep" },
  { id: "e-tier8-prod", source: "tier-8", target: "production-readiness", type: "smoothstep" },
  { id: "e-tier8-devops", source: "tier-8", target: "deployment-devops", type: "smoothstep" },

  // Inter-tier — Internet How → HTML, CSS, JS
  {
    id: "e-how-html",
    source: "how-internet-works",
    target: "html-foundations",
    type: "smoothstep",
  },
  { id: "e-tools-css", source: "basic-tools", target: "css-fundamentals", type: "smoothstep" },

  // HTML → CSS → Modern CSS
  { id: "e-html-css", source: "html-foundations", target: "css-fundamentals", type: "smoothstep" },
  { id: "e-css-modern", source: "css-fundamentals", target: "modern-css", type: "smoothstep" },

  // HTML → JS
  { id: "e-html-js", source: "html-foundations", target: "language-basics", type: "smoothstep" },

  // JS internal chain
  { id: "e-lang-dom", source: "language-basics", target: "dom-manipulation", type: "smoothstep" },
  { id: "e-dom-async", source: "dom-manipulation", target: "async-javascript", type: "smoothstep" },

  // JS → Git
  { id: "e-lang-git", source: "language-basics", target: "git-basics", type: "smoothstep" },
  { id: "e-git-gh", source: "git-basics", target: "github-collaboration", type: "smoothstep" },

  // Core → Framework
  { id: "e-async-react", source: "async-javascript", target: "react", type: "smoothstep" },
  { id: "e-gh-react", source: "github-collaboration", target: "react", type: "smoothstep" },

  // React → Next.js → Tooling
  { id: "e-react-next", source: "react", target: "nextjs-fullstack", type: "smoothstep" },
  { id: "e-react-tool", source: "react", target: "tooling-build", type: "smoothstep" },

  // CSS → Tailwind
  { id: "e-css-tw", source: "css-fundamentals", target: "tailwind-css", type: "smoothstep" },
  { id: "e-modern-tw", source: "modern-css", target: "tailwind-css", type: "smoothstep" },
  { id: "e-tw-shad", source: "tailwind-css", target: "shadcn-ui-radix", type: "smoothstep" },
  { id: "e-shad-ds", source: "shadcn-ui-radix", target: "design-systems", type: "smoothstep" },

  // React → Testing
  { id: "e-react-test", source: "react", target: "unit-integration-testing", type: "smoothstep" },
  {
    id: "e-unit-e2e",
    source: "unit-integration-testing",
    target: "e2e-visual-testing",
    type: "smoothstep",
  },

  // Next → Production
  { id: "e-next-perf", source: "nextjs-fullstack", target: "web-performance", type: "smoothstep" },
  {
    id: "e-perf-prod",
    source: "web-performance",
    target: "production-readiness",
    type: "smoothstep",
  },
  {
    id: "e-prod-devops",
    source: "production-readiness",
    target: "deployment-devops",
    type: "smoothstep",
  },
]
