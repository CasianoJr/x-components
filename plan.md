# Documentation App — Plan

## Goal

Build a documentation site for the `components/ui/` library that:

- Lives in this repo (no separate project)
- Is served locally so we can **prove it works**
- Auto-discovers components from `components/ui/`
- Has a sidebar menu-scrollbar listing all components
- Has a Home page → /components
- Each component page shows: description, props, usage, use cases, tips
- Includes a **React Basics** section (`/react-basics`) documenting every React hook and API with live examples, async simulations, and copy-paste patterns
- Includes a **Frontend Roadmap** (`/roadmap`) — an interactive DAG (Directed Acyclic Graph) built with `@xyflow/react` showing a complete frontend learning path, inspired by roadmap.sh

## High-Level Vision

Transform this repo into a **comprehensive React component library** with **175+ components** across 12 categories, plus a **React API reference** covering all built-in hooks and patterns, plus an **interactive Frontend Roadmap** (<https://roadmap.sh/frontend>) built with `@xyflow/react`. Every component in `components-list.md` that doesn't exist yet will be built. Where a conventional/popular implementation exists (radix-ui, react-aria, ark-ui, shadcn patterns), we defer to that convention — revising existing code if needed to match the standard approach.

---

## 1. Project Scaffolding

Since the repo has **no package.json** or build tooling, we need to add one.

**Decision:** Use **Next.js with App Router** — SSR/SSG built-in, file-based routing, Metadata API for SEO, zero-config TypeScript and Tailwind.

### Steps:

1. `npx create-next-app@latest . -- --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"` in the repo root (or manually add `package.json`, `next.config.ts`, `tsconfig.json`)
2. Install deps: `lucide-react`, `framer-motion`, `@xyflow/react`, `class-variance-authority`, `clsx`, `tailwind-merge`
3. Create `public/` with `robots.txt`, `sitemap.xml`, `favicon.ico`, `og-image-default.png`, `apple-touch-icon.png`
4. Ensure `@/` path alias maps to `src/`
5. Verify `npm run dev` starts the dev server

---

## 2. Linting & Formatting

### 2.1 ESLint

Use Next.js's ESLint integration with `eslint-config-next` for React- and Next.js-aware linting.

**Config file:** `eslint.config.mjs` (Next.js uses flat config with `@next/eslint-plugin-next`)

```ts
// eslint.config.mjs
import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({ baseDirectory: __dirname })

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": ["error", { prefer: "type-imports" }],
    },
  },
]

export default eslintConfig
```

### 2.2 Prettier

**Config file:** `.prettierrc`

```json
{
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf"
}
```

**Plugins:** `prettier-plugin-tailwindcss` to auto-sort Tailwind classes.

**Integration:**

- Prettier as sole formatter
- `eslint-config-prettier` disables conflicting ESLint rules
- VS Code format on save
- npm scripts:
  - `"format": "prettier --write ."`
  - `"lint": "eslint . && prettier --check ."`

### 2.3 VS Code Settings (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
```

### 2.4 Dependencies

```json
{
  "devDependencies": {
    "eslint": "^9.0.0",
    "@eslint/eslintrc": "^3.0.0",
    "eslint-config-next": "^15.0.0",
    "eslint-config-prettier": "^10.0.0",
    "prettier": "^3.5.0",
    "prettier-plugin-tailwindcss": "^0.6.0"
  }
}
```

### 2.5 Verification

- [ ] `npm run lint` passes with zero errors
- [ ] `npm run format` is idempotent (running twice produces no diff)
- [ ] Saving a file in VS Code auto-formats
- [ ] Type-aware lint catches `no-unused-vars` and unexhaustive deps
- [ ] Next.js specific rules (`@next/next/no-html-link-for-pages`, etc.) are enforced

---

## 3. Component Architecture & Conventions

### Guiding Principles

1. **Follow established conventions.** For each component, use the most popular, battle-tested library if one exists:
   - **Radix UI Primitives** — for complex accessible components (dialog, popover, select, dropdown, menu, tabs, accordion, etc.)
   - **react-aria / @react-aria** — for headless behavior patterns
   - **TanStack Table** — for DataTable
   - **react-dropzone / react-uploady** — for file upload
   - **react-datepicker / @ark-ui** — for date pickers
   - **framer-motion** — for all animations and transitions
   - **recharts / visx** — for charts
2. **If existing code diverges from convention, revise it.** All existing shadcn/ui components already follow radix conventions — they stay. But any new component must match the established patterns.
3. **Consistency above all.** Every component must follow the same patterns: `React.forwardRef`, `cn()` utility, `cva()` for variants, named exports, `displayName`, and the same file structure.

### Code Style Rules

1. **Arrow functions only.** Never use `function` declarations. All components, hooks, and helpers use `const Name = () => {}` or `const Name = React.forwardRef(...)` syntax.
2. **No default exports.** Always named exports (`export { Component }` at the bottom).
3. **No semicolons.** Follow the existing convention (no semicolons in current codebase).
4. **Imports order:** React → libraries → relative (`@/`).
5. **Interface before component.** Props interface/type defined right before the component.
6. **displayName** set immediately after the component definition.
7. **Destructure props** in the function signature, spread extras as `...props`.

### Implementation Standard for Every Component

```tsx
"use client"
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const componentVariants = cva("base-styles", {
  variants: {
    variant: { default: "", secondary: "", outline: "" },
    size: { default: "", sm: "", lg: "" },
  },
  defaultVariants: { variant: "default", size: "default" },
})

interface ComponentProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof componentVariants> {}

const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div ref={ref} className={cn(componentVariants({ variant, size, className }))} {...props} />
    )
  },
)
Component.displayName = "Component"
export { Component, componentVariants }
```

### Props Documentation Standard

Every component's props must be documented in `src/docs/component-data.ts` with:

- Full prop name
- TypeScript type string
- Default value
- Description (1 sentence)

---

## 4. Directory Structure

```
x-components/
├── components/
│   ├── back-to-top.tsx      ← existing custom
│   ├── footer.tsx           ← existing custom
│   ├── effects/             ← animation & effect components
│   │   ├── typing-animation.tsx ← moved from components/
│   │   └── ...              ← new animation components
│   └── ui/                  ← shadcn-style UI primitives (48 existing)
│       ├── accordion.tsx    ← existing
│       ├── button.tsx       ← existing
│       └── ...
├── hooks/                   ← all hooks (29 existing)
│   ├── index.ts             ← barrel re-export
│   ├── use-mobile.ts        ← moved from components/ui/
│   ├── use-toast.ts         ← moved from components/ui/
│   ├── use-clipboard.ts     ← new
│   ├── use-debounce.ts      ← new
│   └── ...
├── utils/                   ← all utilities (13 existing)
│   ├── index.ts             ← barrel re-export
│   ├── cn.ts                ← cn() utility (clsx + tailwind-merge)
│   ├── format.ts            ← date/number/currency formatters
│   ├── constants.ts         ← shared constants
│   └── types.ts             ← shared TypeScript types
├── public/                   ← Static assets (served at /)
│   ├── favicon.ico          ← 16×16 / 32×32 favicon
│   ├── og-image-default.png ← 1200×630 default OG image
│   ├── apple-touch-icon.png ← 180×180 iOS icon
│   └── site.webmanifest     ← PWA manifest (optional)
├── src/
│   ├── app/                 ← Next.js App Router pages
│   │   ├── layout.tsx       ← Root layout (wraps all pages)
│   │   ├── page.tsx         ← Home page (/)
│   │   ├── sitemap.ts       ← Dynamic sitemap.xml generation
│   │   ├── robots.ts        ← Dynamic robots.txt generation
│   │   ├── globals.css      ← Tailwind v4 @theme + semantic CSS variables (light & dark)
│   │   ├── components/
│   │   │   ├── page.tsx         ← /components page (sidebar + content)
│   │   │   └── [name]/
│   │   │       └── page.tsx     ← /components/:name page
│   │   ├── react-basics/
│   │   │   ├── page.tsx         ← /react-basics landing page
│   │   │   ├── hooks/
│   │   │   │   └── [name]/
│   │   │   │       └── page.tsx ← /react-basics/hooks/:name
│   │   │   └── api/
│   │   │       └── [name]/
│   │   │           └── page.tsx ← /react-basics/api/:name
│   │   └── roadmap/
│   │       └── page.tsx         ← /roadmap page (React Flow canvas)
│   ├── docs/                 ← Page content components (imported by route files)
│   │   ├── seo.ts           ← Metadata factory functions
│   │   ├── home.tsx         ← Home page content
│   │   ├── sidebar.tsx      ← Reusable sidebar menu-scrollbar
│   │   ├── components-list.tsx  ← /components page content
│   │   ├── component-doc.tsx    ← /components/:name page content
│   │   ├── react-basics/    ← React API docs pages
│   │   │   ├── index.tsx         ← /react-basics landing page content
│   │   │   ├── hook-doc.tsx      ← /react-basics/hooks/:name content
│   │   │   ├── api-doc.tsx       ← /react-basics/api/:name content
│   │   │   └── react-data.ts     ← Curated metadata for all React hooks & APIs
│   │   └── roadmap/          ← Frontend Roadmap page
│   │       ├── index.tsx         ← /roadmap page content (React Flow canvas)
│   │       ├── nodes.ts          ← Node definitions (position, label, category, color)
│   │       ├── edges.ts          ← Edge definitions (connections between nodes)
│   │       ├── data.ts           ← Metadata for each node (title, description, resources)
│   │       └── node-drawer.tsx   ← Sheet/drawer that opens on node click
│   └── lib/
│       ├── utils.ts         ← re-exports cn from @/utils/cn
│       └── component-data.ts  ← Curated metadata for all components
├── next.config.ts
├── package.json
├── tsconfig.json
├── components-list.md
└── plan.md
```

---

## 5. Phased Component Buildout

All 122 proposed components (from `components-list.md`) will be built in phases, grouped by category. Each phase has a theme and a convention anchor.

### Phase A: Typography (11 components)

**Convention anchor:** shadcn/ui typography patterns.

| Component       | Convention / Library  | Notes                                      |
| --------------- | --------------------- | ------------------------------------------ |
| Heading         | Custom `cva` variants | h1-h6 with size/weight/letter-spacing      |
| Text            | Custom `cva` variants | size, weight, color, as prop               |
| Code            | Custom                | Inline `<code>` styling                    |
| Pre / CodeBlock | Custom                | Code block with copy button (lucide-react) |
| Blockquote      | Custom                | Styled blockquote with border accent       |
| Kbd             | Custom                | Keyboard key `<kbd>` styling               |
| List            | Custom                | Ordered/unordered list utilities           |
| Mark            | Custom                | Highlighted `<mark>` text                  |
| Lead            | Custom                | Larger leading paragraph text              |
| Small           | Custom                | Small/caption text variant                 |
| Muted           | Custom                | Muted/de-emphasized text color             |

### ✅ Phase B: Hooks Library (29 hooks — COMPLETED)

**Convention anchor:** @react-aria / react-use patterns.

All hooks live in `hooks/` and are re-exported from `hooks/index.ts`.

| Hook                    | Convention / Library     | Notes                                  |
| ----------------------- | ------------------------ | -------------------------------------- |
| useIsMobile             | window.matchMedia        | Moved from `components/ui/`            |
| useToast                | Reducer pattern          | Moved from `components/ui/`            |
| useClipboard            | navigator.clipboard      | Copy with timeout feedback             |
| useClickOutside         | Custom ref-based         | Detect clicks outside element          |
| useCountdown            | Custom                   | Countdown timer to target date         |
| useDebounce             | Custom                   | Debounce value with delay              |
| useDisclosure           | Custom                   | Open/close/toggle for modals           |
| useDocumentTitle        | Custom                   | Set and restore document title         |
| useEventListener        | Custom                   | Generic typed addEventListener wrapper |
| useHover                | Custom                   | Detect hover state via ref             |
| useIdle                 | Custom                   | Detect user idle state                 |
| useInfiniteScroll       | IntersectionObserver     | Scroll trigger for loading             |
| useInterval             | Custom                   | setInterval with dynamic delay         |
| useIntersectionObserver | IntersectionObserver API | Visibility detection                   |
| useIsFirstRender        | Custom                   | Detect initial render                  |
| useKeyPress             | Custom                   | Keyboard event listener                |
| useLocalStorage         | Custom                   | localStorage with SSR safety           |
| useLockedBody           | Custom                   | Lock body scroll overflow              |
| useMediaQuery           | window.matchMedia        | Responsive breakpoints                 |
| useOnlineStatus         | navigator.onLine         | Track online/offline                   |
| useOS                   | navigator.userAgent      | Detect OS from user agent              |
| usePagination           | Custom                   | Page range calculation with ellipsis   |
| usePrevious             | Custom                   | Store previous value                   |
| useRaf                  | requestAnimationFrame    | RAF callback with delta time           |
| useScrollPosition       | Custom                   | Track scroll X/Y                       |
| useSessionStorage       | Custom                   | sessionStorage with SSR safety         |
| useTimeout              | Custom                   | setTimeout with dynamic delay          |
| useToggle               | Custom                   | Boolean toggle with setTrue/setFalse   |
| useWindowSize           | Custom                   | Track window inner dimensions          |

### Phase C: Advanced Forms (10 components)

**Convention anchor:** react-hook-form + Radix integration patterns from existing form system.

| Component       | Convention / Library                          | Notes                                    |
| --------------- | --------------------------------------------- | ---------------------------------------- |
| AutoComplete    | cmdk (already a dep)                          | Input with filtered suggestions          |
| Combobox        | Radix Popover + cmdk                          | Select with search (like shadcn Command) |
| MultiSelect     | Radix Popover + checkbox group                | Select multiple with chips               |
| DatePicker      | react-day-picker (already a dep via Calendar) | Single date with popover                 |
| DateRangePicker | react-day-picker                              | Range mode with two inputs               |
| FileUpload      | react-dropzone                                | Drag-and-drop with preview               |
| Dropzone        | react-dropzone                                | Standalone zone variant                  |
| Rating          | Custom                                        | Star rating with hover states            |
| SearchInput     | Custom                                        | Input with search icon + clear           |
| NumberInput     | Custom                                        | Stepper with up/down buttons             |

### Phase D: Data Display (10 components)

**Convention anchor:** TanStack Table for DataTable, custom for rest.

| Component       | Convention / Library  | Notes                              |
| --------------- | --------------------- | ---------------------------------- |
| DataTable       | @tanstack/react-table | Full sort/filter/pagination/select |
| TreeView        | Custom recursive      | Collapsible tree                   |
| EmptyState      | Custom                | Icon + message + action slot       |
| Timeline        | Custom                | Vertical timeline with dates       |
| Stat / StatCard | Custom                | Metric card with icon + trend      |
| DescriptionList | Custom                | Key-value definition list          |
| AvatarGroup     | Custom                | Stacked avatars (overlap + count)  |
| StatusDot       | Custom                | Colored dot indicator              |
| ActivityFeed    | Custom                | Chronological event list           |
| Image           | Custom                | Optimized with blur placeholder    |

### Phase E: Feedback & Overlay (10 components)

**Convention anchor:** Radix primitives + framer-motion.

| Component          | Convention / Library      | Notes                            |
| ------------------ | ------------------------- | -------------------------------- |
| Spinner            | Custom                    | SVG spinner with size variants   |
| SpinnerButton      | Existing Button + Spinner | Loading state wrapper            |
| ProgressCircular   | Custom                    | SVG circle progress              |
| ProgressSteps      | Custom                    | Step indicator (numbered/phased) |
| Banner             | Custom                    | Dismissible top banner           |
| Callout            | Custom                    | Inline alert with icon           |
| ConfirmDialog      | Radix AlertDialog         | Simplified presets               |
| BottomSheet        | Custom + framer-motion    | Gesture-driven mobile sheet      |
| Tour / Walkthrough | Custom + framer-motion    | Step-by-step overlay             |
| NotificationBell   | Custom + Popover          | Bell + dropdown list             |

### Phase F: Layout & Navigation (12 components)

**Convention anchor:** Radix primitives + shadcn patterns.

| Component       | Convention / Library          | Notes                                        |
| --------------- | ----------------------------- | -------------------------------------------- |
| Container       | Custom                        | Max-width centered wrapper                   |
| Section         | Custom                        | Themed section with title/actions            |
| Flex            | Custom                        | Flexbox utility component                    |
| Grid            | Custom                        | Responsive CSS grid                          |
| Stack           | Custom                        | Vertical/horizontal spacing                  |
| Center          | Custom                        | Flex centering utility                       |
| Steps / Stepper | Custom                        | Multi-step navigation                        |
| Navbar / Topbar | Custom                        | Fixed top bar with slots                     |
| TreeView        | Radix Collapsible-based       | Nested navigation tree                       |
| AnchorNav       | Custom + IntersectionObserver | Scroll-spy TOC                               |
| Pager           | Custom                        | Previous/next navigation                     |
| AppShell        | Custom                        | Full app layout (sidebar + topbar + content) |

### Planned: Utils Library (13 exports — COMPLETED)

All utilities live in `utils/` and are re-exported from `utils/index.ts`.

| Utility             | Convention / Library  | Notes                           |
| ------------------- | --------------------- | ------------------------------- |
| cn                  | clsx + tailwind-merge | className utility               |
| formatDate          | Intl.DateTimeFormat   | Locale-aware date formatting    |
| formatRelativeDate  | Custom                | Human-readable relative time    |
| formatNumber        | Intl.NumberFormat     | Locale-aware number formatting  |
| formatCompactNumber | Intl.NumberFormat     | Compact notation (1.2K)         |
| formatCurrency      | Intl.NumberFormat     | Currency formatting             |
| formatPercentage    | Custom                | Percentage formatting           |
| truncate            | Custom                | String truncation with ellipsis |
| slugify             | Custom                | URL-friendly string conversion  |
| capitalize          | Custom                | First letter capitalization     |
| pluralize           | Custom                | Singular/plural word selection  |
| BREAKPOINTS         | Constants             | Responsive breakpoint values    |
| KEYBOARD_KEYS       | Constants             | Common keyboard key constants   |

### Phase G: Data Visualization, Effects & Animation, E-Commerce, Social (12 components)

**Convention anchor:** recharts, framer-motion, custom.

| Component       | Convention / Library | Location              | Notes                      |
| --------------- | -------------------- | --------------------- | -------------------------- |
| Gauge           | Custom SVG           | `components/ui/`      | Circular gauge/speedometer |
| ProgressRing    | Custom SVG           | `components/ui/`      | Circular progress          |
| Sparkline       | recharts             | `components/ui/`      | Inline mini chart          |
| FadeIn          | framer-motion        | `components/effects/` | Mount/scroll fade          |
| SlideIn         | framer-motion        | `components/effects/` | Slide from direction       |
| AnimatedCounter | framer-motion        | `components/effects/` | Animated number count      |
| ProductCard     | Custom               | `components/ui/`      | Product display card       |
| StarRating      | Custom               | `components/ui/`      | Interactive star rating    |
| Comment         | Custom               | `components/ui/`      | Comment thread display     |
| ProfileCard     | Custom               | `components/ui/`      | User profile summary       |
| ShareButton     | Custom               | `components/ui/`      | Share with options         |
| Reactions       | Custom               | `components/ui/`      | Emoji reaction bar         |

### Revision of Existing Code

If during implementation any existing component in `components/ui/` is found to deviate from the conventions in §3, it will be revised to match. This includes:

- `function` declarations → rewrite as arrow functions (`const Comp = () => {}`)
- Missing `displayName` — add it
- Missing `React.forwardRef` — wrap it
- Missing `cn()` usage — switch to it
- Incorrect Radix usage — fix to match radix docs
- Missing `"use client"` when needed — add it

Known files that need revision (use `function` instead of arrow style):

- `badge.tsx` — `function Badge` → `const Badge`
- `calendar.tsx` — `function Calendar` → `const Calendar`
- `chart.tsx` — `function useChart` / `function getPayloadConfigFromPayload` → arrow functions
- `carousel.tsx` — `function useCarousel` → `const useCarousel`
- `skeleton.tsx` — `function Skeleton` → `const Skeleton`
- `sidebar.tsx` — `function useSidebar` → `const useSidebar`
- `toaster.tsx` — `export function Toaster` → `const Toaster`
- `components/back-to-top.tsx` → `const BackToTop`
- `components/footer.tsx` → `const Footer`
- `components/effects/typing-animation.tsx` → `const TypingAnimation`
- `hooks/use-mobile.ts` → `const useIsMobile` (already done)

---

## 6. Core Feature: Component Registry (`src/lib/component-data.ts`)

**Purpose:** Single source of truth that knows about every component in `components/ui/`.

It will:

1. Statically list all components from `components/ui/`
2. For each component, store curated metadata:
   - `id` — kebab-case filename
   - `name` — PascalCase component name
   - `category` — one of 12 categories
   - `description` — 1-2 sentence summary
   - `badges` — `"use client"`, `"Radix"`, `"New"`, etc.
   - `props` — array of `{ name, type, default, description }`
   - `usage` — example code string
   - `useCases` — array of strings
   - `tips` — array of `{ title, body }` objects
   - `dependencies` — array of package names
3. Export the registry as typed data for the UI

The registry is manually curated and updated as components are built. This ensures accurate, high-quality documentation.

---

## 7. Routes

| Route | File | Page | Description |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | Home | Hero, description of the library, stats, category grid, CTA button |
| `/components` | `src/app/components/page.tsx` | Components List | Sidebar menu-scrollbar (left) + first component's doc (right) |
| `/components/[name]` | `src/app/components/[name]/page.tsx` | Component Doc | Sidebar menu-scrollbar + detailed doc for the selected component |
| `/react-basics` | `src/app/react-basics/page.tsx` | React Basics Landing | Overview of all React hooks and APIs, grouped by category |
| `/react-basics/hooks/[name]` | `src/app/react-basics/hooks/[name]/page.tsx` | Hook Doc | Detailed page for a specific React built-in hook (useState, useEffect, etc.) with interactive simulation |
| `/react-basics/api/[name]` | `src/app/react-basics/api/[name]/page.tsx` | API Doc | Detailed page for a React API (Suspense, lazy, Portal, etc.) with interactive example |
| `/roadmap` | `src/app/roadmap/page.tsx` | Frontend Roadmap | Interactive DAG built with @xyflow/react showing the frontend learning path from Internet basics to deployment. Click any node to open a drawer with description and resources. |

---

## 8. Home Page (`/`)

### 8.1 Layout

```
┌──────────────────────────────────────────────────────────┐
│  [Hero: geometric abstract background + title + CTA]     │
│  "x-components"  "Production-Ready React Components"     │
│              [Browse Components →]                       │
├──────────────────────────────────────────────────────────┤
│  Stats: 175+ Components · Radix-based · 12 Categories   │
├──────────────────────────────────────────────────────────┤
│  [Category Grid — 12 cards with icons]                   │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                    │
│  │ 🎨 UI │ │ 📝 Form│ │ 📊 Data│ │ ⚡ Effect│           │
│  └──────┘ └──────┘ └──────┘ └──────┘                    │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                    │
│  │ ...  │ │ ...  │ │ ...  │ │ ...  │                    │
│  └──────┘ └──────┘ └──────┘ └──────┘                    │
├──────────────────────────────────────────────────────────┤
│  Feature Highlights (3 cards with illustrations)         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │ Accessible   │ │ Customizable │ │ Fully Typed  │     │
│  │ [illustration]│ │ [illustration]│ │ [illustration]│   │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
├──────────────────────────────────────────────────────────┤
│  Quick Start Code Block                                  │
├──────────────────────────────────────────────────────────┤
│  Footer                                                  │
└──────────────────────────────────────────────────────────┘
```

### 8.2 Hero Section

- **Title:** "x-components" in large display font
- **Subtitle:** "A collection of production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS."
- **Background:** Full-width gradient or abstract geometric SVG pattern (generated inline, no external image load)
- **CTA Button:** "Browse Components →" linking to `/components`

### 8.3 Stats Bar

"175+ Components · Radix-based · Accessible · Customizable · 12 Categories"

### 8.4 Category Grid

Each of the 12 categories gets a card with:

- A **Lucide icon** (not an external image) representing the category
- Category name
- Component count
- Links to `/components?category=xxx`

Icon mapping:

| Category            | Lucide Icon       |
| ------------------- | ----------------- |
| Typography          | `Text`            |
| Forms & Input       | `FileInput`       |
| Data Display        | `Table`           |
| Feedback & Overlay  | `Bell`            |
| Layout & Navigation | `LayoutDashboard` |
| Data Visualization  | `BarChart3`       |
| Effects & Animation | `Sparkles`        |
| E-Commerce          | `ShoppingCart`    |
| Social              | `Users`           |
| Hooks (utility)     | `Code2`           |
| React API Docs      | `BookOpen`        |
| Roadmap             | `Map`             |

### 8.5 Feature Highlights

3 cards with decorative illustrations (generated inline SVGs):

- **Accessible** — abstract keyboard/focus SVG pattern
- **Customizable** — abstract palette/sliders SVG pattern
- **Fully Typed** — abstract code/brackets SVG pattern

### 8.6 Quick Start Code Snippet

Inline code block showing how to use `import { Button } from "@/components/ui/button"`.

### 8.7 Footer

Links to each component category.

---

## 9. Components Page (`/components`)

**Layout (split-pane):**

```
┌──────────────────┬─────────────────────────────────────┐
│   Left Sidebar    │        Right Content Area           │
│   (scroll-area)   │                                     │
│                   │   Shows doc for selected component  │
│   ☐ Accordion    │   or "Select a component" message    │
│   ☐ Alert        │                                     │
│   ☐ Alert Dialog │                                     │
│   ☐ Aspect Ratio │                                     │
│   ... scroll ...  │                                     │
└──────────────────┴─────────────────────────────────────┘
```

**Sidebar menu-scrollbar:**

- Uses `<ScrollArea>` from `components/ui/scroll-area.tsx`
- Lists all components from the registry, sorted by category then alphabetically
- Category headers are sticky within the scroll area
- Active component is highlighted
- Clicking navigates to `/components/:name`
- Search/filter input at the top to filter components by name

---

## 10. Component Doc Page (`/components/:name`)

Each doc page shows:

### 10.1 Header

- Component name (title case)
- Category badge
- Badges: `"use client"` if applicable, `Radix` if it wraps a Radix primitive, `New` if recently added

### 10.2 Description

- 1-2 sentence description of what the component does
- Example: _"A modal dialog that interrupts the user with important content and requires a response."_

### 10.3 Props Table

| Prop        | Type                                      | Default     | Description                  |
| ----------- | ----------------------------------------- | ----------- | ---------------------------- |
| `variant`   | `"default" \| "destructive" \| "outline"` | `"default"` | Visual style variant         |
| `size`      | `"default" \| "sm" \| "lg" \| "icon"`     | `"default"` | Size of the button           |
| `asChild`   | `boolean`                                 | `false`     | Change the root element      |
| `className` | `string`                                  | `—`         | Additional CSS classes       |
| `children`  | `React.ReactNode`                         | `—`         | Content inside the component |

Source of truth: manually curated from each component's interface and `cva()` variants.

### 10.4 Live Preview

An interactive **live preview** showing the component rendered in real-time. The preview is built by rendering the component itself (dogfooding) with its default props, and includes prop controls so the user can toggle variants, sizes, and states.

```
┌────────────────────────────────────────────┐
│  Live Preview          [dark mode toggle]  │
│                                            │
│  ┌──────────────────────────────────────┐  │
│  │                                      │  │
│  │     [Component renders here]         │  │
│  │                                      │  │
│  │  e.g. <Button variant="default">    │  │
│  │                                      │  │
│  └──────────────────────────────────────┘  │
│                                            │
│  Prop Controls:                            │
│  [variant: default ▼]  [size: default ▼]  │
│  [disabled: ☐]         [asChild: ☐]       │
└────────────────────────────────────────────┘
```

No external images needed — the component renders live in the browser. For components that require specific data (DataTable, charts), use **mock data fixtures** defined inline within the doc page.

### 10.5 Usage Example

Bulleted list of real-world scenarios:

- Form submissions (primary action)
- Cancelling operations (secondary/ghost variant)
- Danger zone actions (destructive variant)

### 10.6 Tips

- **Connect Provider:** If the component needs a context provider (e.g., `Tooltip.Provider`, `Toaster`), show exactly where to place it and how.
- **Accessibility:** Notes about keyboard navigation, focus management, ARIA attributes.
- **Performance:** When to use `asChild` for composition.
- **Gotchas:** Common mistakes and how to avoid them.

### 10.7 Dependencies

List of packages that must be installed to use this component (e.g., `@radix-ui/react-tooltip`, `lucide-react`).

---

## 11. React API & Patterns Documentation (`/react-basics`)

A dedicated section of the docs site that documents **every React built-in hook and API** with clear explanations, real-world examples, and interactive simulations using async/await to demonstrate effects live.

### 11.1 Structure

```
/react-basics                            → Landing page: overview grid of all hooks & APIs
/react-basics/hooks/useState             → Detailed page for useState
/react-basics/hooks/useEffect            → Detailed page for useEffect (with async simulation)
/react-basics/hooks/useRef               → Detailed page for useRef
/react-basics/hooks/useReducer           → Detailed page for useReducer
/react-basics/hooks/useContext           → Detailed page for useContext
/react-basics/hooks/useMemo              → Detailed page for useMemo
/react-basics/hooks/useCallback          → Detailed page for useCallback
/react-basics/hooks/useLayoutEffect      → Detailed page for useLayoutEffect
/react-basics/hooks/useImperativeHandle  → Detailed page for useImperativeHandle
/react-basics/hooks/useDeferredValue     → Detailed page for useDeferredValue
/react-basics/hooks/useTransition        → Detailed page for useTransition
/react-basics/hooks/useId                → Detailed page for useId
/react-basics/hooks/useSyncExternalStore → Detailed page for useSyncExternalStore
/react-basics/hooks/useInsertionEffect   → Detailed page for useInsertionEffect
/react-basics/hooks/useDebugValue        → Detailed page for useDebugValue
/react-basics/hooks/use                  → Detailed page for React 19 `use()` hook
/react-basics/hooks/useOptimistic        → Detailed page for React 19 useOptimistic
/react-basics/hooks/useFormStatus        → Detailed page for React 19 useFormStatus
/react-basics/hooks/useActionState       → Detailed page for React 19 useActionState
/react-basics/api/Suspense               → Detailed page for Suspense
/react-basics/api/lazy                   → Detailed page for React.lazy
/react-basics/api/ErrorBoundary          → Detailed page for Error Boundary pattern
/react-basics/api/createPortal           → Detailed page for createPortal
/react-basics/api/createContext          → Detailed page for createContext
/react-basics/api/forwardRef             → Detailed page for forwardRef
/react-basics/api/memo                   → Detailed page for React.memo
/react-basics/api/Fragment               → Detailed page for Fragment
/react-basics/api/StrictMode             → Detailed page for StrictMode
/react-basics/api/startTransition        → Detailed page for startTransition
/react-basics/api/flushSync              → Detailed page for flushSync
/react-basics/api/createElement          → Detailed page for createElement
/react-basics/api/cloneElement           → Detailed page for cloneElement
/react-basics/api/Children               → Detailed page for Children utilities
```

### 11.2 Page Layout for Each Hook/API

Each doc page follows this structure:

#### 11.2.1 Header

- Hook/API name (e.g., `useState`)
- Category badge: `State`, `Effect`, `Ref`, `Context`, `Performance`, `Other`, `React 19`
- Short one-line tagline: _"Manage local component state"_

#### 11.2.2 Signature

TypeScript type signature showing the exact types and generics:

```tsx
function useState<S>(initialState: S | (() => S)): [S, Dispatch<SetStateAction<S>>]
```

#### 11.2.3 Description

Clear 2-3 sentence explanation of what the hook does, when to reach for it, and common pitfalls.

#### 11.2.4 Parameters Table

| Parameter | Type | Default | Description |
| --------- | ---- | ------- | ----------- |

#### 11.2.5 Returns Table

| Return | Type | Description |
| ------ | ---- | ----------- |

#### 11.2.6 Basic Usage

Simple, minimal example showing the hook in action:

```tsx
const [count, setCount] = useState(0)
return <button onClick={() => setCount((c) => c + 1)}>{count}</button>
```

#### 11.2.7 Interactive Simulation

A live simulation using `async/await` to demonstrate the hook's behavior with visual feedback:

- **State changes are animated** — see each re-render with timing
- **Async workflows** — simulated API calls, timers, and side effects are shown with delays
- **State timeline** — a visual log of state transitions over time
- **Console-like output** — see `console.log` equivalent messages as they fire

For example, for `useEffect`:

```tsx
// Simulation: component mounts, fetches data, shows loading state
function Simulation() {
  const [data, setData] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetch = async () => {
      await new Promise((r) => setTimeout(r, 2000)) // simulated delay
      if (!cancelled) {
        setData("Loaded after 2s")
        setLoading(false)
      }
    }
    fetch()
    return () => {
      cancelled = true
    }
  }, [])

  return <div>{loading ? "⏳ Loading..." : `✅ ${data}`}</div>
}
```

#### 11.2.8 Real-World Scenarios (2+ per hook)

Each hook doc includes **at least two concrete, runnable examples** grounded in a specific app scenario. Every example includes a **problem statement**, the **implementation**, and a **walkthrough** of what happens at each step.

Example for `useState`:

**Scenario 1: Toggle a settings panel**
_Problem:_ A dashboard has a collapsible filters panel. Clicking "Filters" should open it; clicking again or pressing Escape should close it. The panel's open/closed state must be tracked locally — no global store needed.

```tsx
function FilterPanel() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    document.addEventListener("keydown", handler)
    return () => document.removeEventListener("keydown", handler)
  }, [isOpen])

  return (
    <div>
      <button onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? "Hide Filters" : "Show Filters"}
      </button>
      {isOpen && <aside className="filters">{/* filter controls */}</aside>}
    </div>
  )
}
```

_Walkthrough:_ `isOpen` starts `false`. Click sets it to `true`, the `useEffect` registers the Escape listener, and the panel renders. Pressing Escape triggers `setIsOpen(false)`, the cleanup removes the listener, and the panel unmounts.

**Scenario 2: Multi-step form wizard step index**
_Problem:_ A checkout wizard has 4 steps (Cart → Shipping → Payment → Confirmation). The active step index must persist across re-renders but reset when the user navigates away.

```tsx
const STEP_COUNT = 4

function CheckoutWizard() {
  const [step, setStep] = useState(0)

  const canGoNext = step < STEP_COUNT - 1
  const canGoPrev = step > 0

  return (
    <div>
      <StepIndicator current={step} total={STEP_COUNT} />
      {step === 0 && <CartStep onComplete={() => setStep((s) => s + 1)} />}
      {step === 1 && (
        <ShippingStep
          onBack={() => setStep((s) => s - 1)}
          onComplete={() => setStep((s) => s + 1)}
        />
      )}
      {step === 2 && (
        <PaymentStep
          onBack={() => setStep((s) => s - 1)}
          onComplete={() => setStep((s) => s + 1)}
        />
      )}
      {step === 3 && <ConfirmationStep />}
      <div className="flex justify-between">
        <button disabled={!canGoPrev} onClick={() => setStep((s) => s - 1)}>
          Back
        </button>
        <button disabled={!canGoNext} onClick={() => setStep((s) => s + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}
```

_Walkthrough:_ `step` starts at `0` (Cart). Each "Next" increments it via the functional updater `s => s + 1`, which is safe even in strict mode (double-invocation). Conditional rendering shows only the active step's component. The "Back"/"Next" buttons are disabled at boundaries.

#### 11.2.9 Why This Hook vs Alternatives

A direct comparison table followed by a short recommendation paragraph. This helps the reader decide **when** to reach for this hook vs something else.

```markdown
| Instead of …                   | … use useState when …                              | … prefer the alternative when …                                 |
| ------------------------------ | -------------------------------------------------- | --------------------------------------------------------------- |
| `useReducer`                   | State is a single primitive or simple object       | State logic involves multiple sub-values or complex transitions |
| `useRef`                       | The value drives the UI and should trigger renders | The value should persist without causing re-renders             |
| External store (Zustand/Redux) | State is local to one component or its subtree     | State must be shared across many distant components             |
| Class `this.setState`          | You're writing a functional component              | You're maintaining a legacy class component                     |
```

**Recommendation paragraph example for `useState`:**

> Prefer `useState` as the default choice for any local component state. It is the simplest primitive React offers. Only graduate to `useReducer` when you have multiple state fields that change together (e.g., form state with `dirty`, `touched`, `values`), or when state transitions are complex enough that a reducer makes them testable. Use `useRef` instead when you need a mutable value that should never trigger a re-render (e.g., animation frame IDs, timer handles).

#### 11.2.10 Concrete Example: `useRef`

Full scenario-driven example for `useRef`:

**Scenario 1: Auto-focus search input on page load**
_Problem:_ When a search page mounts, the cursor should immediately appear in the search input without the user clicking it first.

```tsx
function SearchPage() {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  return (
    <div>
      <input ref={inputRef} type="search" placeholder="Search..." />
    </div>
  )
}
```

_Walkthrough:_ `useRef(null)` creates a ref object persisted across renders. Attaching it as a `ref` on `<input>` populates `inputRef.current` with the DOM node after mount. The `useEffect` (empty deps, runs once) calls `.focus()` on it. No re-render is needed — ref mutations are invisible to React's render cycle.

**Scenario 2: Track previous count value**
_Problem:_ A counter component needs to display both the current count and what it was before the last increment/decrement.

```tsx
function Counter() {
  const [count, setCount] = useState(0)
  const prevCountRef = useRef(0)

  useEffect(() => {
    prevCountRef.current = count
  }, [count])

  const prevCount = prevCountRef.current

  return (
    <div>
      <p>Now: {count}</p>
      <p>Before: {prevCount}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  )
}
```

_Walkthrough:_ `prevCountRef` stores the previous value. Each render reads `prevCountRef.current` before the `useEffect` updates it to the current `count`. This gives us the "old" value during render and updates it after commit. This pattern is simpler than a custom `usePrevious` hook — and demonstrates why refs are the tool for values that bridge render cycles.

**Comparison: `useRef` vs `useState` vs `useMemo`**

| Instead of …          | … use `useRef` when …                                                                           | … prefer the alternative when …                                                        |
| --------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `useState`            | You need to persist a value across renders without triggering a re-render (timer IDs, DOM refs) | The value directly affects what the user sees and should trigger a re-render on change |
| `useMemo`             | You need a stable identity (e.g., a callback or object) that doesn't reset each render          | You need to cache an expensive computation result, not just identity                   |
| Module-level variable | The value belongs to a specific component instance, not the module                              | The value is truly global and shared across all instances                              |

**Recommendation:** Use `useRef` whenever you need to "remember" something without causing a re-render. The most common use case is DOM element access, but it also shines for holding interval IDs, animation frame handles, or any mutable value that bridges the gap between renders. Do **not** use it as a hidden state mechanism — if a value change should update the UI, it belongs in `useState`.

#### 11.2.11 Common Patterns

3-5 bullet points showing real-world usage patterns with code snippets:

- **Counter** — increment/decrement/reset
- **Form state** — object state with spread
- **Lazy initialization** — expensive computation

#### 11.2.12 Pitfalls & Tips

- Stale closures — how to avoid them
- Batching — when does React batch updates
- Infinite loops — common causes in useEffect

#### 11.2.13 Related APIs

Links to related hooks and APIs (e.g., `useReducer` for complex state, `useRef` for mutable values).

### 11.3 Data Source: `src/docs/react-basics/react-data.ts`

A curated metadata file similar to `component-data.ts` but for React built-ins:

```ts
interface Scenario {
  title: string // e.g. "Toggle a settings panel"
  problem: string // One-sentence problem description
  code: string // Runnable code snippet
  walkthrough: string // Step-by-step explanation of what happens
}

interface Alternative {
  insteadOf: string // Hook/pattern to avoid using, e.g. "useReducer"
  useWhen: string // Condition for using this hook
  preferWhen: string // Condition for using the alternative instead
}

interface ReactHookData {
  id: string // kebab-case e.g. "use-state"
  name: string // e.g. "useState"
  category: "state" | "effect" | "ref" | "context" | "performance" | "other" | "react-19"
  description: string
  since: string // e.g. "React 16.8"
  signature: string // TypeScript type signature
  params: Array<{ name: string; type: string; default?: string; description: string }>
  returns: Array<{ name: string; type: string; description: string }>
  usage: string // Code string
  simulation: string // Code string for interactive simulation
  scenarios: Scenario[] // 2+ real-world scenarios with code and walkthrough
  alternatives: Alternative[] // Comparison table: when to use this vs alternatives
  recommendation: string // Short paragraph advising when to reach for this hook
  patterns: Array<{ title: string; code: string }>
  tips: Array<{ title: string; body: string }>
  related: string[] // IDs of related hooks/APIs
}
```

---

## 12. Frontend Roadmap (`/roadmap`)

An interactive learning roadmap built with `@xyflow/react` (React Flow), inspired by <https://roadmap.sh/frontend>. It visualizes the complete frontend development path as a DAG (Directed Acyclic Graph) where nodes represent topics and edges represent dependencies/prerequisites.

### 12.1 Layout & Structure

The roadmap is organized as a **top-to-bottom tiered DAG** with 8 tiers:

```
Tier 1:  Internet (foundation)
Tier 2:  HTML · CSS
Tier 3:  JavaScript (core)
Tier 4:  Version Control · Package Managers
Tier 5:  Frameworks (React, Vue, Angular)
Tier 6:  Testing · Web APIs
Tier 7:  Build Tools · Deployment
Tier 8:  Advanced Topics (performance, security, monorepos)
```

Each tier has a distinct background color and label. Nodes within a tier are laid out horizontally. Edges flow downward connecting prerequisite nodes to dependent nodes.

### 12.2 Node Categories & Colors

| Category        | Color             | Description                         |
| --------------- | ----------------- | ----------------------------------- |
| Internet        | `#2563eb` blue    | Foundation web concepts             |
| HTML            | `#e9730f` orange  | Markup and structure                |
| CSS             | `#7c3aed` violet  | Styling and layout                  |
| JavaScript      | `#ca8a04` amber   | Core language                       |
| Version Control | `#059669` emerald | Git and collaboration               |
| Framework       | `#dc2626` red     | Frontend frameworks                 |
| Testing         | `#0891b2` cyan    | Testing strategies                  |
| Web APIs        | `#4f46e5` indigo  | Browser and network APIs            |
| Build & Deploy  | `#be185d` pink    | Tooling and deployment              |
| Advanced        | `#65a30d` lime    | Performance, security, architecture |

### 12.3 Data Source: `src/docs/roadmap/nodes.ts`

```ts
interface RoadmapNode {
  id: string
  type: "topic" | "category"
  position: { x: number; y: number }
  data: {
    label: string
    category: string
    description: string
    resources?: { label: string; url: string }[]
    isCompleted?: boolean
    isActive?: boolean
  }
  parentId?: string // for child topics under a category header
  style?: object
}
```

### 12.4 Data Source: `src/docs/roadmap/edges.ts`

```ts
interface RoadmapEdge {
  id: string
  source: string // prerequisite node id
  target: string // dependent node id
  type?: "smoothstep" | "default"
  animated?: boolean
  style?: object
}
```

### 12.5 Data Source: `src/docs/roadmap/data.ts`

Full metadata for every node including extended descriptions, external links, estimated learning time, and related topics.

```ts
interface RoadmapNodeData {
  id: string
  title: string
  shortDescription: string // Displayed in the node
  description: string // Full description in the drawer
  category: string
  tier: number
  estimatedTime?: string // e.g. "2-3 days"
  resources: { label: string; url: string }[]
  prerequisites: string[] // Node IDs that should be completed first
  relatedTopics: string[] // Node IDs of related topics
}
```

### 12.6 Interaction: Node Click → Drawer

Clicking any node opens a **Sheet** (drawer from the right side) displaying:

```
┌─────────────────────────────────────────┐
│  [Category Badge]  [Time]               │
│  # Title                                │
│                                         │
│  ─── Full Description ───               │
│  Paragraph explaining the topic         │
│  in detail.                             │
│                                         │
│  ─── Resources ───                      │
│  • 📄 MDN Web Docs                      │
│  • 📘 Frontend Masters                  │
│  • 🎥 YouTube Tutorial                  │
│                                         │
│  ─── Prerequisites ───                  │
│  • How the Internet Works  → clickable  │
│  • What is HTTP          → clickable    │
│                                         │
│  ─── Related Topics ───                 │
│  • DNS  • Hosting  • Browsers          │
│                                         │
│  [Mark as Complete] [Close]             │
└─────────────────────────────────────────┘
```

The Sheet uses the existing `Sheet` component from `components/ui/sheet.tsx` (dogfooding).

### 12.7 Features

- **Full-text search** — filter nodes by name from a search bar at the top
- **Zoom & pan** — React Flow built-in controls
- **MiniMap** — React Flow minimap in the bottom-right corner
- **Progress tracking** — nodes can be marked as completed (persisted to localStorage via `useLocalStorage`)
- **Responsive** — adapts layout for mobile (collapses to scrollable list)
- **Dark mode** — respects the site-wide dark mode toggle
- **Keyboard navigation** — Tab to focus nodes, Enter to open, Escape to close

### 12.8 Dependencies

- `@xyflow/react` — React Flow library (v12+)
- `@radix-ui/react-sheet` — already a dep via existing shadcn Sheet component

---

## 13. Data Flow

```
component-data.ts  ──→  Sidebar (menu-scrollbar list)
                    ──→  ComponentDoc (renders props, description, etc.)
                    ──→  Home page (stats, category grid, feature highlights)

react-data.ts      ──→  ReactBasicsSidebar (hook/api list)
                    ──→  HookDoc (renders signature, usage, simulation)
                    ──→  ApiDoc (renders signature, usage, simulation)

roadmap/data.ts    ──→  RoadmapCanvas (React Flow graph)
  nodes.ts         ──→  Custom nodes (styled per category)
  edges.ts         ──→  Animated edges between prerequisites
                    ──→  NodeDrawer (Sheet with full description on click)
```

All pages import from their respective registry files.

---

## 14. Styling & Theme

### 14.1 Approach

Use Tailwind CSS v4's `@theme` directive (CSS-based configuration) to define a semantic color palette. All colors are defined as CSS custom properties in a single `src/globals.css` file, making them trivial to change later.

**Key principles:**

- **Semantic tokens** — colors are named by their role (`primary`, `secondary`, `background`, `foreground`, `muted`, `border`, etc.), not by their visual value
- **Single source of truth** — all color tokens live in `src/globals.css`; components never reference raw hex values
- **Dark mode via class strategy** — a `.dark` class on `<html>` toggles all tokens; persisted via `useLocalStorage`
- **Dogfood components** — use the existing shadcn components to build the docs site itself

### 14.2 `src/globals.css` — Complete Theme Setup

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  /* ─── Border Radius ─── */
  --radius: 0.5rem;

  /* ─── Font Family ─── */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* ─── Primary: Blue-based ─── */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;

  /* ─── Secondary: Slate-based ─── */
  --color-secondary-50: #f8fafc;
  --color-secondary-100: #f1f5f9;
  --color-secondary-200: #e2e8f0;
  --color-secondary-300: #cbd5e1;
  --color-secondary-400: #94a3b8;
  --color-secondary-500: #64748b;
  --color-secondary-600: #475569;
  --color-secondary-700: #334155;
  --color-secondary-800: #1e293b;
  --color-secondary-900: #0f172a;

  /* ─── Success: Green ─── */
  --color-success-50: #f0fdf4;
  --color-success-500: #22c55e;
  --color-success-900: #14532d;

  /* ─── Warning: Amber ─── */
  --color-warning-50: #fffbeb;
  --color-warning-500: #f59e0b;
  --color-warning-900: #78350f;

  /* ─── Danger: Red ─── */
  --color-danger-50: #fef2f2;
  --color-danger-500: #ef4444;
  --color-danger-900: #7f1d1d;

  /* ─── Info: Cyan ─── */
  --color-info-50: #ecfeff;
  --color-info-500: #06b6d4;
  --color-info-900: #164e63;

  /* ─── Roadmap Category Colors ─── */
  --color-roadmap-internet: #2563eb;
  --color-roadmap-html: #e9730f;
  --color-roadmap-css: #7c3aed;
  --color-roadmap-javascript: #ca8a04;
  --color-roadmap-git: #059669;
  --color-roadmap-framework: #dc2626;
  --color-roadmap-testing: #0891b2;
  --color-roadmap-api: #4f46e5;
  --color-roadmap-deploy: #be185d;
  --color-roadmap-advanced: #65a30d;
}

@layer base {
  :root {
    /* ─── Semantic Light Tokens ─── */
    --background: #ffffff;
    --foreground: #0a0a0a;
    --card: #ffffff;
    --card-foreground: #0a0a0a;
    --popover: #ffffff;
    --popover-foreground: #0a0a0a;
    --primary: var(--color-primary-600);
    --primary-foreground: #fafafa;
    --secondary: var(--color-secondary-100);
    --secondary-foreground: var(--color-secondary-900);
    --muted: var(--color-secondary-100);
    --muted-foreground: var(--color-secondary-500);
    --accent: var(--color-secondary-100);
    --accent-foreground: var(--color-secondary-900);
    --destructive: var(--color-danger-500);
    --destructive-foreground: #fafafa;
    --success: var(--color-success-500);
    --success-foreground: #fafafa;
    --warning: var(--color-warning-500);
    --warning-foreground: #0a0a0a;
    --info: var(--color-info-500);
    --info-foreground: #fafafa;
    --border: var(--color-secondary-200);
    --input: var(--color-secondary-200);
    --ring: var(--color-primary-500);
    --sidebar-background: var(--color-secondary-50);
    --sidebar-foreground: var(--color-secondary-900);
    --sidebar-primary: var(--color-primary-600);
    --sidebar-primary-foreground: #fafafa;
    --sidebar-accent: var(--color-secondary-200);
    --sidebar-accent-foreground: var(--color-secondary-900);
    --sidebar-border: var(--color-secondary-200);
    --sidebar-ring: var(--color-primary-500);
  }

  .dark {
    /* ─── Semantic Dark Tokens ─── */
    --background: #0a0a0a;
    --foreground: #fafafa;
    --card: #0a0a0a;
    --card-foreground: #fafafa;
    --popover: #0a0a0a;
    --popover-foreground: #fafafa;
    --primary: #fafafa;
    --primary-foreground: #171717;
    --secondary: var(--color-secondary-800);
    --secondary-foreground: var(--color-secondary-100);
    --muted: var(--color-secondary-800);
    --muted-foreground: var(--color-secondary-400);
    --accent: var(--color-secondary-800);
    --accent-foreground: var(--color-secondary-100);
    --destructive: var(--color-danger-900);
    --destructive-foreground: #fafafa;
    --success: var(--color-success-900);
    --success-foreground: #fafafa;
    --warning: var(--color-warning-900);
    --warning-foreground: #fafafa;
    --info: var(--color-info-900);
    --info-foreground: #fafafa;
    --border: var(--color-secondary-700);
    --input: var(--color-secondary-700);
    --ring: #d4d4d4;
    --sidebar-background: var(--color-secondary-900);
    --sidebar-foreground: var(--color-secondary-100);
    --sidebar-primary: #fafafa;
    --sidebar-primary-foreground: #171717;
    --sidebar-accent: var(--color-secondary-700);
    --sidebar-accent-foreground: var(--color-secondary-100);
    --sidebar-border: var(--color-secondary-700);
    --sidebar-ring: #d4d4d4;
  }
}
```

### 14.3 Semantic Token Reference

| Token                      | Light Value | Dark Value | Usage                                   |
| -------------------------- | ----------- | ---------- | --------------------------------------- |
| `--background`             | `#ffffff`   | `#0a0a0a`  | Page background                         |
| `--foreground`             | `#0a0a0a`   | `#fafafa`  | Default text color                      |
| `--card`                   | `#ffffff`   | `#0a0a0a`  | Card/surface background                 |
| `--card-foreground`        | `#0a0a0a`   | `#fafafa`  | Card text color                         |
| `--popover`                | `#ffffff`   | `#0a0a0a`  | Dropdown/tooltip background             |
| `--popover-foreground`     | `#0a0a0a`   | `#fafafa`  | Popover text                            |
| `--primary`                | `#2563eb`   | `#fafafa`  | Primary buttons, links, active states   |
| `--primary-foreground`     | `#fafafa`   | `#171717`  | Text on primary backgrounds             |
| `--secondary`              | `#f1f5f9`   | `#1e293b`  | Secondary surfaces, badges              |
| `--secondary-foreground`   | `#0f172a`   | `#f1f5f9`  | Text on secondary backgrounds           |
| `--muted`                  | `#f1f5f9`   | `#1e293b`  | Muted backgrounds (code blocks, inputs) |
| `--muted-foreground`       | `#64748b`   | `#94a3b8`  | De-emphasized text                      |
| `--accent`                 | `#f1f5f9`   | `#1e293b`  | Hover states, highlighted items         |
| `--accent-foreground`      | `#0f172a`   | `#f1f5f9`  | Text on accent backgrounds              |
| `--destructive`            | `#ef4444`   | `#7f1d1d`  | Delete/danger actions                   |
| `--destructive-foreground` | `#fafafa`   | `#fafafa`  | Text on destructive backgrounds         |
| `--border`                 | `#e2e8f0`   | `#334155`  | Borders, dividers, separators           |
| `--input`                  | `#e2e8f0`   | `#334155`  | Input field borders                     |
| `--ring`                   | `#3b82f6`   | `#d4d4d4`  | Focus ring outlines                     |
| `--success`                | `#22c55e`   | `#14532d`  | Success states, confirmations           |
| `--warning`                | `#f59e0b`   | `#78350f`  | Warning states, alerts                  |
| `--info`                   | `#06b6d4`   | `#164e63`  | Info notices                            |
| `--sidebar-background`     | `#f8fafc`   | `#0f172a`  | Sidebar background                      |
| `--sidebar-foreground`     | `#0f172a`   | `#f1f5f9`  | Sidebar text                            |
| `--sidebar-accent`         | `#e2e8f0`   | `#334155`  | Sidebar hover/active                    |

### 14.4 Usage in Components

All components use the tokens via Tailwind utility classes. No raw hex values anywhere:

```tsx
{/* ❌ Bad: hardcoded hex */}
<div className="bg-blue-600 text-white px-4 py-2">

{/* ✅ Good: semantic tokens */}
<div className="bg-primary text-primary-foreground px-4 py-2 rounded-md">
```

Tailwind v4 maps CSS variables to utility classes automatically:

- `bg-background` → background color
- `text-foreground` → text color
- `border-border` → border color
- `bg-primary` → primary background
- `text-primary-foreground` → text on primary

### 14.5 Dark Mode Toggle

```tsx
// src/docs/theme-toggle.tsx
"use client"

import { useLocalStorage } from "@/hooks/use-local-storage"
import { useEffect } from "react"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const { value: isDark, setValue: setIsDark } = useLocalStorage("theme", false)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  return (
    <button onClick={() => setIsDark(!isDark)} aria-label="Toggle dark mode">
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
```

### 14.6 Component Style Standards

Each component follows the same pattern to ensure visual consistency:

1. **Layout utilities** — `flex`, `grid`, `gap-*`, `p-*`, `m-*` for spacing
2. **Semantic background** — `bg-background`, `bg-card`, `bg-muted`, `bg-primary`
3. **Semantic text** — `text-foreground`, `text-muted-foreground`, `text-primary-foreground`
4. **Semantic borders** — `border-border`, `divide-border`, `ring-ring`
5. **Radius** — `rounded-md` (default), `rounded-lg` (cards), `rounded-full` (pill)
6. **Shadows** — `shadow-sm` (cards), `shadow-md` (dropdowns), `shadow-lg` (modals)
7. **Transitions** — `transition-colors` for color changes, `transition-all` for layout

### 14.7 Roadmap Category Colors

The roadmap node colors use dedicated `--color-roadmap-*` tokens mapped in the `@theme` block. Each node category gets a distinct hue:

| Category        | Token                             | Light Color |
| --------------- | --------------------------------- | ----------- |
| Internet        | `var(--color-roadmap-internet)`   | `#2563eb`   |
| HTML            | `var(--color-roadmap-html)`       | `#e9730f`   |
| CSS             | `var(--color-roadmap-css)`        | `#7c3aed`   |
| JavaScript      | `var(--color-roadmap-javascript)` | `#ca8a04`   |
| Version Control | `var(--color-roadmap-git)`        | `#059669`   |
| Framework       | `var(--color-roadmap-framework)`  | `#dc2626`   |
| Testing         | `var(--color-roadmap-testing)`    | `#0891b2`   |
| Web APIs        | `var(--color-roadmap-api)`        | `#4f46e5`   |
| Build & Deploy  | `var(--color-roadmap-deploy)`     | `#be185d`   |
| Advanced        | `var(--color-roadmap-advanced)`   | `#65a30d`   |

---

## 15. SEO & Metadata

### 15.1 Approach

Next.js provides first-class SEO support with zero additional libraries:

1. **Static SEO files** — `robots.txt`, `favicon.ico`, `og-image.png`, etc. live in `public/` and are served directly
2. **Per-page metadata** — Next.js Metadata API (`metadata` export / `generateMetadata`) sets `<title>`, `<meta>`, OG tags per route
3. **Dynamic sitemap** — Next.js `sitemap.ts` route handler generates `sitemap.xml` from the component registry at request time
4. **Dynamic robots.txt** — Next.js `robots.ts` route handler generates `robots.txt`
5. **SSR by default** — All metadata is rendered server-side; crawlers see the full `<head>` without executing JS

**Rationale:** Next.js Metadata API is built-in, supports both static and dynamic metadata, works with SSR/SSG, and requires no runtime JS for crawlers to see tags.

### 15.2 Directory — `public/` Static Files

```
x-components/
├── public/
│   ├── favicon.ico            ← 16×16 / 32×32 favicon
│   ├── apple-touch-icon.png   ← 180×180 iOS icon
│   ├── og-image-default.png   ← 1200×630 default OG image
│   └── site.webmanifest       ← PWA manifest (optional)
└── ...
```

`robots.txt` and `sitemap.xml` are generated dynamically via Next.js route handlers (see below).

### 15.3 `src/app/robots.ts`

```ts
import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://x-components.vercel.app/sitemap.xml",
  }
}
```

Generates `/robots.txt` at build time.

### 15.4 `src/app/sitemap.ts`

```ts
import type { MetadataRoute } from "next"
import { componentRegistry } from "@/lib/component-data"

const BASE_URL = "https://x-components.vercel.app"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: "2026-07-02", changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${BASE_URL}/components`,
      lastModified: "2026-07-02",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/react-basics`,
      lastModified: "2026-07-02",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/roadmap`,
      lastModified: "2026-07-02",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  const componentPages: MetadataRoute.Sitemap = componentRegistry.map((c) => ({
    url: `${BASE_URL}/components/${c.id}`,
    lastModified: "2026-07-02",
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticPages, ...componentPages]
}
```

Generates `/sitemap.xml` dynamically from the component registry — no manual updates needed when new components are added.

### 15.5 Metadata Factory: `src/docs/seo.ts`

Helper functions that return Next.js `Metadata` objects:

```ts
import type { Metadata } from "next"

const SITE_NAME = "x-components"
const SITE_URL = "https://x-components.vercel.app"
const DEFAULT_OG_IMAGE = "/og-image-default.png"

export function homeMetadata(): Metadata {
  return {
    title: `${SITE_NAME} — Production-Ready React Components`,
    description:
      "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS. Accessible, customizable, and fully typed.",
    openGraph: {
      title: `${SITE_NAME} — Production-Ready React Components`,
      description:
        "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
      url: SITE_URL,
      siteName: SITE_NAME,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — Production-Ready React Components`,
      description:
        "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
      images: [DEFAULT_OG_IMAGE],
    },
  }
}

export function componentsMetadata(): Metadata {
  return {
    title: `Components — ${SITE_NAME}`,
    description:
      "Browse all 175+ UI components. Search by name, filter by category, view props, usage, and examples.",
    openGraph: {
      title: `Components — ${SITE_NAME}`,
      description:
        "Browse all 175+ UI components. Search by name, filter by category, view props, usage, and examples.",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  }
}

export function componentMetadata(id: string, name: string): Metadata {
  return {
    title: `${name} — ${SITE_NAME}`,
    description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
    openGraph: {
      title: `${name} — ${SITE_NAME}`,
      description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
      type: "article",
      publishedTime: "2026-07-02",
      modifiedTime: "2026-07-02",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — ${SITE_NAME}`,
      description: `Documentation for the ${name} React component: props, usage examples, use cases, and best practices.`,
      images: [DEFAULT_OG_IMAGE],
    },
    alternates: {
      canonical: `${SITE_URL}/components/${id}`,
    },
  }
}

export function reactBasicsMetadata(): Metadata {
  return {
    title: `React API & Patterns — ${SITE_NAME}`,
    description:
      "Documentation for every React built-in hook and API with interactive async simulations. Learn useState, useEffect, useRef, Suspense, and more.",
  }
}

export function hookMetadata(name: string): Metadata {
  return {
    title: `${name} — React Hook — ${SITE_NAME}`,
    description: `Interactive documentation for React's ${name} hook: signature, parameters, returns, and live async simulation.`,
    alternates: {
      canonical: `${SITE_URL}/react-basics/hooks/${name.toLowerCase()}`,
    },
  }
}

export function roadmapMetadata(): Metadata {
  return {
    title: `Frontend Roadmap — ${SITE_NAME}`,
    description:
      "An interactive frontend learning roadmap built with React Flow. 8 tiers from Internet basics to advanced topics. Track your progress.",
  }
}
```

### 15.6 Integration in Pages

Next.js App Router uses `metadata` export for static pages and `generateMetadata` for dynamic pages:

```tsx
// Static page (src/app/page.tsx)
import { homeMetadata } from "@/docs/seo"

export const metadata = homeMetadata()

export default function HomePage() {
  return <main>...</main>
}
```

```tsx
// Dynamic page (src/app/components/[name]/page.tsx)
import { componentMetadata } from "@/docs/seo"
import { getComponentData } from "@/lib/component-data"

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const component = getComponentData(name)
  return componentMetadata(component.id, component.name)
}

export default async function ComponentDocPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  // ... render component doc
}
```

### 15.7 JSON-LD Structured Data

JSON-LD is embedded directly in page components via `<script>` tags (Next.js supports this in Server Components):

```tsx
// src/app/layout.tsx
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "x-components",
  url: "https://x-components.vercel.app",
  description: "A collection of production-ready React components.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://x-components.vercel.app/components?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
```

### 15.8 App Layout (`src/app/layout.tsx`)

The root layout sets site-wide defaults:

```tsx
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  metadataBase: new URL("https://x-components.vercel.app"),
  title: {
    default: "x-components — Production-Ready React Components",
    template: "%s — x-components",
  },
  description:
    "A collection of 175+ production-ready React components built with shadcn/ui, Radix Primitives, and Tailwind CSS.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    siteName: "x-components",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
```

### 15.9 Verification

- [ ] Each route has unique `<title>` and `<meta name="description">` via `metadata` exports
- [ ] OpenGraph tags present (og:title, og:description, og:image, og:url)
- [ ] Twitter Card tags present
- [ ] Canonical link present on every dynamic page
- [ ] `/robots.txt` returns correct content (generated from `src/app/robots.ts`)
- [ ] `/sitemap.xml` returns all URLs including dynamically generated component pages
- [ ] Default OG image exists in `public/`
- [ ] JSON-LD structured data present (WebSite schema in root layout)
- [ ] No duplicate meta tags in `<head>`
- [ ] Metadata renders in server HTML (view page source to confirm)

### 15.10 Built-in SSR Advantage

Unlike the previous Vite SPA approach where crawlers needed JS execution to see metadata, Next.js renders all metadata server-side. This means:

- Google, Bing, and other crawlers see complete `<head>` on every page load
- Social media crawlers (Facebook, Twitter, Slack) get correct OG tags on first request
- No FOUC (flash of unstyled content) or meta tag flickering
- `generateMetadata` handles dynamic pages (component docs, hook docs) with zero client JS

---

## 16. Performance & Optimization

### 16.1 Code Splitting

#### Route-Level Splitting (Built-in)

Next.js App Router provides automatic route-level code splitting — each route directory (`src/app/*/page.tsx`) becomes a separate chunk automatically. No explicit `React.lazy` calls needed.

The `@xyflow/react` bundle (~150 KB gzipped) is automatically split into its own chunk for the `/roadmap` route.

#### Component-Level Splitting (On-Interaction)

Use `next/dynamic` for heavy components loaded only on interaction:

```tsx
import dynamic from "next/dynamic"

const HeavyComponent = dynamic(() => import("./HeavyComponent"), {
  loading: () => <Loading />,
})

function Parent() {
  const [show, setShow] = useState(false)
  return (
    <>
      <button onClick={() => setShow(true)}>Load Heavy</button>
      {show && <HeavyComponent />}
    </>
  )
}
```

Components that qualify:

- **Roadmap** — `@xyflow/react` bundle (~150 KB gzipped) — already auto-split by route
- **React Basics simulations** — async demo components with `framer-motion`
- **Code syntax highlighting** — highlight.js / shiki can be heavy

### 16.2 Bundle Analysis

```bash
npm install -D @next/bundle-analyzer
```

```ts
// next.config.ts
import withBundleAnalyzer from "@next/bundle-analyzer"

const config = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
})({
  // ... other config
})

export default config
```

### 16.3 Image Strategy

The docs site minimizes external image dependencies. Most visuals are **inline SVGs** or **CSS gradients** — no external image CDN required. For the few raster images needed, use the following sourcing strategy.

#### 16.3.1 Image Inventory

| Location                         | Image                                 | Type               | Source                                                                                                                                                          | Format                          | Max Size     |
| -------------------------------- | ------------------------------------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ------------ |
| Hero background                  | Abstract geometric pattern            | Inline SVG         | Hand-coded (repeating triangles/circles + gradient overlay)                                                                                                     | SVG                             | —            |
| Feature cards (3)                | Abstract illustrations                | Inline SVG         | Hand-coded (keyboard icon, palette icon, brackets icon)                                                                                                         | SVG                             | < 1 KB each  |
| Category grid                    | Category icons                        | Lucide React icons | Imported from `lucide-react` package                                                                                                                            | SVG (component)                 | —            |
| Component previews               | Live component rendering              | N/A                | Rendered live in-browser (dogfooding)                                                                                                                           | N/A                             | —            |
| `public/favicon.ico`             | Favicon (multi-size)                  | Raster             | Generated via `favicon-generator.org` or `realfavicongenerator.net`                                                                                             | ICO                             | < 15 KB      |
| `public/apple-touch-icon.png`    | iOS bookmark icon                     | Raster             | Generated alongside favicon                                                                                                                                     | PNG                             | < 50 KB      |
| `public/og-image-default.png`    | OpenGraph social card                 | Raster             | **Option A:** Generated via `@vercel/og` or `satori` (HTML→PNG at build time) — recommended. **Option B:** Designed in Figma/Canva and exported at 1200×630 px. | PNG                             | < 100 KB     |
| Component screenshots (optional) | Visual preview of rendered components | Screenshot         | Puppeteer/Playwright script that renders each component and captures a 800×600 PNG during build                                                                 | WebP (in `public/screenshots/`) | < 50 KB each |

#### 16.3.2 OG Image Generation (Recommended: `@vercel/og` / `satori`)

Generate the default OG image at build time using `@vercel/og` (Satori + Resvg). This produces a pixel-perfect 1200×630 PNG from React components — no headless browser needed.

```ts
// scripts/generate-og-image.tsx
import satori from "satori"
import { Resvg } from "@resvg/resvg-js"
import fs from "fs"

const svg = await satori(
  <div style={{ width: 1200, height: 630, background: "linear-gradient(135deg, #2563eb, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
    <h1 style={{ fontSize: 72, color: "white", fontWeight: 700 }}>x-components</h1>
    <p style={{ fontSize: 32, color: "#e2e8f0", marginTop: 16 }}>
      Production-Ready React Components
    </p>
  </div>,
  { width: 1200, height: 630, fonts: [{ name: "Inter", data: fs.readFileSync("public/fonts/Inter-Regular.ttf"), weight: 400 }] },
)

const png = new Resvg(svg).render().asPng()
fs.writeFileSync("public/og-image-default.png", png)
```

**Alternative (simpler):** Design a static OG image in Canva/Figma and export it. Place in `public/og-image-default.png`. Replace when branding changes.

#### 16.3.3 Component Screenshots (Optional)

For social sharing of individual component pages, capture screenshots during build:

```ts
// scripts/capture-screenshots.ts
import puppeteer from "puppeteer"

const COMPONENTS = ["button", "dialog", "card" /* ... */]

async function capture() {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()
  for (const name of COMPONENTS) {
    await page.goto(`http://localhost:3000/components/${name}`)
    await page.waitForSelector(".live-preview")
    await page.screenshot({ path: `public/screenshots/${name}.webp` })
  }
  await browser.close()
}
```

This is **optional** — add only if SEO teams request per-component social cards. The live preview is always sufficient for in-browser browsing.

#### 16.3.4 Optimization Rules

| Asset Type         | Optimization                                               |
| ------------------ | ---------------------------------------------------------- |
| Inline SVGs        | Minified (svgo/strip `xmlns`, `fill-rule`, unused groups)  |
| PNG (OG image)     | Compressed with `pngquant` or Squoosh (< 100 KB target)    |
| WebP (screenshots) | Quality 80, lossy                                          |
| Favicon ICO        | Include 16×16, 32×32, 48×48 frames                         |
| All images         | Lazy-loaded (`loading="lazy"`) except OG image and favicon |

No production images are loaded from external CDNs. All assets are self-hosted in `public/`.

### 16.4 Font Loading

Use `font-display: swap` and preload critical fonts:

```css
/* globals.css */
@font-face {
  font-family: "Inter";
  font-style: normal;
  font-weight: 400 700;
  font-display: swap;
  src: url("/fonts/Inter-Variable.woff2") format("woff2");
}
```

Next.js handles font preloading automatically via `next/font`:

```tsx
// src/app/layout.tsx
import { Inter } from "next/font/google"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})
```

If self-hosting fonts, add the preload link in `layout.tsx` `<head>` via `next/font/local`.

### 16.5 CSS Optimization

- Tailwind CSS v4 purges unused styles automatically (no `content` config needed)
- Dark mode uses CSS custom properties only — no class-based style duplication
- Avoid inline `<style>` tags — all styles go through Tailwind utilities or `globals.css`
- Use `@layer` (already in globals.css) to control cascade order

### 16.6 React-Specific Optimizations

1. **`React.memo`** — Use on heavy components that re-render often:
   - Roadmap nodes (50+ nodes re-render on pan/zoom)
   - Sidebar component list (filters trigger frequent re-renders)
2. **`useMemo` / `useCallback`** — For expensive computations and stable callbacks passed to children
3. **Virtualization** — If sidebar list exceeds ~100 entries, use `react-window` or `@tanstack/virtual`
4. **Profile with React DevTools** — Identify and fix unnecessary re-renders

### 16.7 Build Configuration

```ts
// next.config.ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@radix-ui/react-icons"],
  },
}

export default nextConfig
```

| Optimization    | Implementation                                                |
| --------------- | ------------------------------------------------------------- |
| Minification    | SWC (Next.js default, Rust-based, fastest JS minifier)        |
| Tree-shaking    | Automatic via SWC + package.json `sideEffects`                |
| Route splitting | Automatic per `src/app/*/page.tsx` (no manual config)         |
| Source maps     | Disabled in production (`productionBrowserSourceMaps: false`) |
| Preload hints   | Automatic for critical assets (fonts, above-fold images)      |

### 16.8 Lighthouse Targets

| Metric                         | Target   |
| ------------------------------ | -------- |
| Performance                    | ≥ 90     |
| Accessibility                  | ≥ 95     |
| Best Practices                 | ≥ 95     |
| SEO                            | ≥ 95     |
| First Contentful Paint (FCP)   | < 1.5 s  |
| Largest Contentful Paint (LCP) | < 2.5 s  |
| Total Blocking Time (TBT)      | < 200 ms |
| Cumulative Layout Shift (CLS)  | < 0.1    |
| Critical bundle (gzip)         | < 200 KB |

### 16.9 Verification

- [ ] `npm run build` succeeds and reports bundle sizes
- [ ] Route-level splitting works: each route loads only its own chunk (network tab)
- [ ] `@xyflow/react` and `framer-motion` are in separate chunks (`dist/assets/`)
- [ ] OG image is < 100 KB at 1200×630 px
- [ ] Font displays immediately with no flash of invisible text (FOUT)
- [ ] Lighthouse scores meet targets on production build
- [ ] No unused CSS in production build
- [ ] Clicking "Load Heavy" triggers a separate chunk load

---

## 17. Verification ("Show it's working")

After building, we will:

1. **`npm run dev`** — starts the Next.js dev server
2. **Screenshot** of the Home page (hero, stats, category grid, CTA)
3. **Screenshot** of `/components` with the sidebar and a selected component doc
4. **Screenshot** of a component doc page (e.g., Drawer) showing props table, usage, use cases, tips
5. **Confirm navigation** — clicking sidebar items changes the URL and content without page reload
6. **Confirm scrollarea** — sidebar scrolls independently
7. **Screenshot** showing a newly built component (e.g., DataTable or DatePicker) with its doc page
8. **Screenshot** of dark mode toggle working
9. **Screenshot** of sidebar search/filter filtering components
10. **Screenshot** of `/react-basics` landing page showing hook/API grid
11. **Screenshot** of a hook doc page (e.g., useEffect) showing async simulation with loading→complete state
12. **Screenshot** of an API doc page (e.g., Suspense) showing fallback and resolved states
13. **Confirm** all components use semantic tokens (`bg-primary`, `text-foreground`, etc.) — grep for hardcoded hex colors
14. **Screenshot** of `/roadmap` showing the full interactive DAG with all 8 tiers
15. **Screenshot** of a node click opening the Sheet drawer with description and resources
16. **Confirm** node marking as completed persists across page reload
17. **Screenshot** of dark mode — toggle once, verify all surfaces, text, borders, and roadmap nodes adapt
18. **Confirm** dark mode preference persists after page refresh

---

## 18. Implementation Order

| # | Phase | Task | Key Files |
|---|---|---|---|---|
| 1 | **Scaffold** | Scaffold Next.js project + install all deps | `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx` |
| 2 | **Tooling** | Set up ESLint config, Prettier, `.vscode/settings.json`, add npm scripts | `eslint.config.mjs`, `.prettierrc`, `.vscode/settings.json` |
| 3 | **CI/CD** | Create GitHub Actions CI workflow | `.github/workflows/ci.yml` |
| 4 | **Scaffold** | Create `cn()` utility | `utils/cn.ts` + `src/lib/utils.ts` (re-export) |
| 5 | **Scaffold** | Create `globals.css` with `@theme` colors, semantic CSS variables, dark mode, and roadmap category colors | `src/globals.css` |
| 6 | **Scaffold** | Create initial `component-data.ts` with all entries (metadata first, code later) | `src/lib/component-data.ts` |
| 7 | **SEO** | Create metadata factory in `seo.ts`, wire `metadata` exports in all page files, add dynamic `sitemap.ts` and `robots.ts` route handlers, add `public/` static files (favicon, OG image) | `src/docs/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `public/favicon.ico`, `public/og-image-default.png`, `public/apple-touch-icon.png` |
| 8 | **Docs UI** | Build Sidebar component | `src/docs/sidebar.tsx` |
| 9 | **Docs UI** | Build Home page | `src/docs/home.tsx` |
| 10 | **Docs UI** | Build Component Doc page | `src/docs/component-doc.tsx` |
| 11 | **Docs UI** | Build Components List page | `src/docs/components-list.tsx` |
| 12 | **Docs UI** | Wire up route pages in `src/app/` (import from `src/docs/`) | `src/app/page.tsx`, `src/app/components/page.tsx`, etc. |
| 13 | **Docs UI** | Wire up globals.css with @theme colors + dark mode toggle | `src/app/globals.css`, `src/docs/theme-toggle.tsx` |
| 14 | **Docs UI** | Verify automatic route-level code splitting (Next.js built-in) | — |
| 15 | **Verify** | Test docs site: `npm run dev`, verify Home + Components pages | — |
| 16 | **Phase A** | Build Typography components (11) | `components/ui/heading.tsx`, `text.tsx`, `code.tsx`, `blockquote.tsx`, `kbd.tsx`, etc. |
| 17 | **✅ Phase B** | Build Hooks (29 — **DONE**) | `hooks/use-clipboard.ts`, `use-debounce.ts`, etc. |
| 18 | **✅ Utils** | Build Utils (13 — **DONE**) | `utils/cn.ts`, `format.ts`, `constants.ts`, `types.ts` |
| 19 | **Phase C** | Build Advanced Forms (10) | `components/ui/combobox.tsx`, `date-picker.tsx`, `file-upload.tsx`, etc. |
| 20 | **Phase D** | Build Data Display (10) | `components/ui/data-table.tsx`, `tree-view.tsx`, `empty-state.tsx`, etc. |
| 21 | **Phase E** | Build Feedback & Overlay (10) | `components/ui/spinner.tsx`, `callout.tsx`, `bottom-sheet.tsx`, etc. |
| 22 | **Phase F** | Build Layout & Navigation (12) | `components/ui/container.tsx`, `navbar.tsx`, `app-shell.tsx`, etc. |
| 23 | **Phase G** | Build Data Viz, Effects, E-Commerce, Social (12) | `components/ui/gauge.tsx`, `components/effects/fade-in.tsx`, etc. |
| 24 | **Phase H** | Build React API & Patterns docs (React hooks + APIs with simulations) | `src/docs/react-basics/react-data.ts`, `hook-doc.tsx`, `api-doc.tsx`, `index.tsx` |
| 25 | **Phase I** | Build Frontend Roadmap with @xyflow/react | `src/docs/roadmap/index.tsx`, `nodes.ts`, `edges.ts`, `data.ts`, `node-drawer.tsx` |
| 26 | **Perf** | Apply performance optimizations: bundle analysis, image optimization, font preloading, React.memo on roadmap nodes | `next.config.ts` |
| 27 | **Deploy** | Deploy to Vercel, connect custom domain, verify SSR routes work, confirm CI passes on PRs | Vercel dashboard |
| 28 | **Verify** | Full verification: all pages render, Lighthouse meets targets, code splitting confirmed | — |
| 29 | **Polish** | Revise existing code if it diverges from conventions | Any existing `components/ui/*` files |

---

## 19. Risks & Mitigations

| Risk | Mitigation |
|---|---|---|
| `@/` path alias doesn't resolve with Next.js | Next.js App Router supports `@/` out of the box via `tsconfig.json` paths |
| Importing shadcn components fails (missing deps) | Install all required packages (radix, cva, etc.) from the existing imports |
| Component code expects specific project structure | Replicate the path alias `@/` → `src/` and keep `components/` at root |
| Manual metadata is tedious or inaccurate | Update `component-data.ts` alongside each component build |
| 122 new components is a large scope | Build in phases with clear category boundaries; each phase is independently testable |
| New dependencies conflict with existing ones | Check `package.json` before adding any new dep; prefer libraries already in use |
| @xyflow/react node layout is complex for 50+ nodes | Use `dagre` for automatic DAG layout or manually tier positions; test with sample data first |
| Roadmap drawer (`node-drawer.tsx`) needs to be responsive | Use the existing `Sheet` component; test on mobile viewports |
| Client components need `"use client"` directive | Next.js defaults to Server Components — add `"use client"` at the top of any file using hooks, event handlers, or browser APIs |
| Dynamic component params resolve as Promises in Next.js 15+ | Use `const { name } = await params` in page components with `params: Promise<{...}>` |

---

## 20. Commit Convention

Every meaningful step gets a structured commit so the git log tells a clear story.

### 20.1 Commit Per Logical Step

| Scenario           | When to commit                                          | Example message                                                |
| ------------------ | ------------------------------------------------------- | -------------------------------------------------------------- |
| Scaffolding        | After project init, deps installed, dev server verified | `feat: scaffold Next.js app with Tailwind and ESLint`          |
| New component      | After component file + registry entry + docs metadata   | `feat(ui): add NumberInput component with stepper`             |
| New page           | After route file + content component + metadata export  | `feat(docs): add /react-basics landing page`                   |
| Bug fix            | After fix is verified working                           | `fix: update AutoComplete internal state on value prop change` |
| Convention cleanup | After batch revision of existing code                   | `refactor: add "use client" to 13 hook-using components`       |
| Configuration      | After tooling change                                    | `chore: add prettier-plugin-tailwindcss`                       |
| SEO                | After metadata, sitemap, or robots change               | `feat(seo): add dynamic sitemap generation from registry`      |
| Refactor           | After restructuring without behavior change             | `refactor: convert function declarations to arrow functions`   |
| Polish             | After lint/type fixes, minor cleanup                    | `style: fix unused imports and sort tailwind classes`          |

### 20.2 Commit Style

- Use [Conventional Commits](https://www.conventionalcommits.org/) prefixes: `feat:`, `fix:`, `refactor:`, `chore:`, `style:`, `docs:`
- Imperative mood, no period at end
- Keep to ~72 chars for the summary line
- Reference issues or related commits in the body if useful

### 20.3 Workflow

1. Complete one logical step
2. `git add` only the files relevant to that step
3. `git commit` with a descriptive message
4. Move to the next step

This produces a readable history like:

```
feat: scaffold Next.js app with Tailwind and ESLint
feat(seo): add dynamic sitemap and robots route handlers
feat(docs): build Home page with hero, stats, category grid
feat(ui): add Container, Flex, Grid, Stack layout components
fix: sync AutoComplete value prop to internal state on update
refactor: add "use client" directive to client components
```

---

## 21. CI/CD & Deployment

### 21.1 Platform: Vercel

Deploy to **Vercel** (free tier) — the most natural host for Next.js, with zero-config builds, automatic HTTPS, and instant preview deployments for every PR.

**Why Vercel:**

- Native Next.js support (detects framework automatically)
- Automatic SSL and custom domain
- Preview deployments with unique URLs per PR
- Edge Network for global CDN
- SSR/SSG support out of the box (no SPA rewrites needed)

### 21.2 Vercel Configuration

Next.js projects on Vercel require **no `vercel.json`** — the framework is auto-detected. The default configuration is:

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "installCommand": "npm ci"
}
```

No SPA rewrites are needed: Next.js handles routing natively through SSR and file-based routing.

### 21.3 GitHub Actions Workflow (`.github/workflows/ci.yml`)

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Type check
        run: npx tsc --noEmit

      - name: Build
        run: npm run build

      - name: Upload build artifact
        if: github.ref == 'refs/heads/main'
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist/
```

**What each step does:**

| Step            | Command                 | Purpose                              |
| --------------- | ----------------------- | ------------------------------------ |
| Install         | `npm ci`                | Clean install from lockfile          |
| Lint            | `npm run lint`          | ESLint + Prettier check              |
| Type check      | `npx tsc --noEmit`      | TypeScript compilation check         |
| Build           | `npm run build`         | Production build (Next.js)           |
| Upload artifact | `upload-pages-artifact` | Persist build for deploy (main only) |

### 21.4 npm Scripts

Next.js provides standard scripts out of the box:

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint && prettier --check .",
    "format": "prettier --write .",
    "typecheck": "tsc --noEmit"
  }
}
```

### 21.5 Vercel Deployment Setup (Manual, One-Time)

1. Push repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Framework preset: **Next.js** (auto-detected)
4. Environment variables: **None required** (fully client-side)
5. Custom domain (optional): Add in Vercel dashboard → Domains

**Automatic behavior once configured:**

| Event             | Action                                              |
| ----------------- | --------------------------------------------------- |
| Push to `main`    | Production deploy to `x-components.vercel.app`      |
| Open PR           | Preview deploy to `x-components-git-xxx.vercel.app` |
| Merge PR          | Production deploy triggered automatically           |
| Link posted in PR | Vercel bot posts preview URL                        |

### 21.6 PR Workflow

```
Developer creates branch → opens PR
         ↓
  Vercel creates preview deployment
         ↓
  GitHub Actions runs CI (lint, typecheck, build)
         ↓
  PR checks show ✅ / ❌
         ↓
  Reviewer clicks preview URL, verifies changes
         ↓
  PR merged → Vercel deploys to production
```

### 21.7 Environment Variables

This docs site uses **SSR with Next.js** — no server-side environment variables are needed for basic operation. All configuration (theme, routes, component metadata) is embedded at build time.

Future needs (if any):

| Variable               | Purpose                        | Required                   |
| ---------------------- | ------------------------------ | -------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL for OG tags | No (hardcoded as fallback) |
| `NEXT_PUBLIC_GA_ID`    | Google Analytics tracking ID   | When analytics added       |

### 21.8 Verification

- [ ] `npm run build` succeeds on CI
- [ ] `npm run lint` passes with zero errors
- [ ] `npx tsc --noEmit` reports zero type errors
- [ ] Production deployment at `https://x-components.vercel.app` loads all routes
- [ ] Navigating to `/components/button` directly renders the page (SSR, not SPA)
- [ ] Preview deployment URL is posted on every PR
- [ ] Custom domain (if configured) redirects to HTTPS
- [ ] `robots.txt` and `sitemap.xml` are accessible on production
- [ ] Lighthouse CI scores meet targets on production URL
