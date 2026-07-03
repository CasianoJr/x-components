# x-components

A React component library with 175+ accessible, customizable components built on Radix UI, shadcn/ui conventions, Tailwind CSS v4, and framer-motion.

![Full Page Snapshot](fullpage_snapshot.png)

## Features

- **175+ Components** — forms, overlays, layouts, data display, feedback, effects, e-commerce, social
- **Accessible** — all components follow WAI-ARIA standards, keyboard navigable, screen-reader friendly
- **Customizable** — every component uses Tailwind CSS; override styles with `className` or CSS variables
- **Dark Mode** — built-in theme system with system preference detection and manual toggle
- **Live Previews** — interactive component examples on every doc page with ErrorBoundary fallback
- **Interactive Documentation** — searchable component explorer, API tables, real-world code examples, use cases, tips
- **Learning Roadmap** — interactive DAG-powered React learning path with `@xyflow/react`
- **22 Effect & Domain Components** — animations (FadeIn, Parallax, Stagger, TypingAnimation), e-commerce (ProductGrid, CartDrawer), social (PostCard, ProfileCard, Reactions)

## Tech Stack

- **Framework:** Next.js 15 (App Router), TypeScript
- **UI:** shadcn/ui, Radix Primitives, Tailwind CSS v4, framer-motion, lucide-react
- **Docs:** Custom `ComponentDoc` renderer with `propGroups` API tables, `CodeBlock` with copy-to-clipboard
- **Roadmap:** `@xyflow/react` (ReactFlow DAG)
- **Charts:** recharts, embla-carousel-react, react-day-picker

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

| Command              | Description                     |
| -------------------- | ------------------------------- |
| `npm run dev`        | Start dev server (Turbopack)    |
| `npm run build`      | Production build                |
| `npm run start`      | Start production server         |
| `npm run lint`       | ESLint + Prettier check         |
| `npm run format`     | Prettier format                 |
| `npm run typecheck`  | TypeScript type checking        |

## Project Structure

```
src/
  app/              — Next.js App Router pages and layouts
  components/       — shadcn/ui component implementations
  docs/             — Documentation renderers, data, previews
  lib/              — Utilities, hooks, component registry
hooks/              — Custom React hooks
public/             — Static assets (favicon, OG image, manifest)
components/ui/      — 107+ UI component source files
```

## Sections

- **Components** — full catalog with API tables, live previews, examples
- **React Basics** — 25 hooks and APIs documented with usage and examples
- **Custom Hooks** — 29 custom hooks with signatures, params, examples
- **Animations** — 13 effect components with live demos
- **Roadmap** — interactive React learning path

## License

MIT

---

Developed by **Casiano Fernandez** with AI
