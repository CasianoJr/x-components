# Todo — x-components

> **Project status: 100% complete** — All 73 tasks across 11 phases are done. Build passes (11 static + 5 dynamic routes, 0 errors). 107 components documented, 22 missing components built, ReactFlow DAG roadmap, polished home page, responsive sidebars, public assets, dark mode.

---

## How to Use This File

Each phase is **sequential** — complete Phase 1 before Phase 2. Within a phase, items are ordered by dependency. Each item is a self-contained task that an AI can execute independently.

**Status legend:**

- `[ ]` — Not started
- `[~]` — In progress / partially done
- `[x]` — Completed

---

## Phase 0: Inventory & Audit (Prerequisite) — **4/4 [x]**

Before building anything, know what exists.

| #   | Task  | Description                                                  | Status                                        |
| --- | ----- | ------------------------------------------------------------ | --------------------------------------------- |
| 0.1 | `[x]` | Run `npm run build` — fix all build errors first             | ✅ Build passes (11 static, 5 dynamic routes) |
| 0.2 | `[x]` | Run `npm run lint` — fix all lint errors                     | ✅ 0 errors, 4 pre-existing warnings          |
| 0.3 | `[x]` | Run `npm run typecheck` — fix all type errors                | ✅ 0 errors                                   |
| 0.4 | `[x]` | Run `prettier --check .` — auto-format with `npm run format` | ✅ Clean                                      |

---

## Phase 1: Public Assets & Meta — **5/5 [x]**

The `public/` directory is empty. Before deploying or SEO verification, add these.

| #   | Task  | Description                                                                                | File(s)                                   |
| --- | ----- | ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| 1.1 | `[x]` | **Favicon** — Generate 16×16 + 32×32 `favicon.ico`                                         | `public/favicon.ico`                      |
| 1.2 | `[x]` | **OG image** — 1200×630 default OG image for social sharing                                | `public/og-image-default.png`             |
| 1.3 | `[x]` | **Apple touch icon** — 180×180 iOS home screen icon                                        | `public/apple-touch-icon.png`             |
| 1.4 | `[x]` | **Site manifest** — PWA `site.webmanifest`                                                 | `public/site.webmanifest`                 |
| 1.5 | `[x]` | **Verify sitemap & robots** — Hit `/sitemap.xml` and `/robots.txt` after dev server starts | `src/app/sitemap.ts`, `src/app/robots.ts` |

---

## Phase 2: Component Registry — Full Data Coverage — **4/4 [x]**

`src/lib/component-data.ts` has **27 entries** covering **26 documented components** out of **107 UI component files** (~24% coverage). Each entry must have: description, category, badges, props (name/type/default/description), usage code, examples, useCases, tips, dependencies.

| #   | Task  | Description                                                                                   | File(s)                                       |
| --- | ----- | --------------------------------------------------------------------------------------------- | --------------------------------------------- |
| 2.1 | `[x]` | **Audit coverage** — List which of the 107 UI components are missing from `componentRegistry` | `src/lib/component-data.ts`, `components/ui/` |
| 2.2 | `[x]` | **Add missing entries** — For each missing component, add a full `ComponentEntry` object      | `src/lib/component-data.ts`                   |
| 2.3 | `[x]` | **Fill incomplete entries** — For existing entries missing props/examples/tips, fill them in  | `src/lib/component-data.ts`                   |
| 2.4 | `[x]` | **Verify types** — Ensure `ComponentEntry` interface matches what `component-doc.tsx` expects | `src/lib/component-data.ts`                   |

---

## Phase 3: Component Revision (Conformance) — **5/5 [x]**

Plan §3 requires: arrow functions, named exports, `React.forwardRef`, `cn()`, `displayName`, `"use client"` when needed.

| #   | Task  | Description                                                                                                                                            | File(s)                                                                                                                                                                          |
| --- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.1 | `[x]` | **Fix `function` declarations → arrow functions** — Convert all `function Comp` to `const Comp = React.forwardRef(...)` or `const Comp = (...) => { }` | Known: `badge.tsx`, `calendar.tsx`, `chart.tsx` (useChart, getPayloadConfigFromPayload), `carousel.tsx` (useCarousel), `skeleton.tsx`, `sidebar.tsx` (useSidebar), `toaster.tsx` |
| 3.2 | `[x]` | **Add missing `displayName`** — After every component definition, add `Component.displayName = "ComponentName"`                                        | Check all `components/ui/*.tsx`                                                                                                                                                  |
| 3.3 | `[x]` | **Add missing `"use client"`** — Any component using hooks, event handlers, or browser APIs needs it                                                   | Check all `components/ui/*.tsx`                                                                                                                                                  |
| 3.4 | `[x]` | **Verify `cn()` usage** — Ensure all components use `cn()` for class merging, not template literals                                                    | Check all `components/ui/*.tsx`                                                                                                                                                  |
| 3.5 | `[x]` | **Verify `React.forwardRef`** — Ensure interactive components forward refs                                                                             | Check `button`, `input`, `dialog`, etc.                                                                                                                                          |

---

## Phase 4: Missing Components — **22/22 [x]**

Compare `components/ui/` against `components-list.md`. Build any that don't exist.

### 4A — Effects & Animation (0/6)

All live in `components/effects/`.

| #   | Component | Convention        | Notes         |
| --- | --------- | ----------------- | ------------- |
| 4.1 | `[x]`     | SlideIn           | framer-motion | Slide from direction prop      |
| 4.2 | `[x]`     | ScaleIn           | framer-motion | Scale on mount                 |
| 4.3 | `[x]`     | Reveal            | framer-motion | Scroll reveal animation        |
| 4.4 | `[x]`     | AnimatedCounter   | framer-motion | Animated number counter        |
| 4.5 | `[x]`     | AnimatedCheckmark | Custom SVG    | Success checkmark              |
| 4.6 | `[x]`     | Motion            | framer-motion | General-purpose motion wrapper |

### 4B — Data Display (0/1)

| #   | Component | Convention | Notes                   |
| --- | --------- | ---------- | ----------------------- |
| 4.7 | `[x]`     | DataTable  | `@tanstack/react-table` | Sort, filter, pagination, selection |

### 4C — Feedback & Overlay (0/1)

| #   | Component | Convention         | Notes                  |
| --- | --------- | ------------------ | ---------------------- |
| 4.8 | `[x]`     | Tour / Walkthrough | framer-motion + custom | Step-by-step overlay |

### 4D — E-Commerce (0/6)

| #    | Component | Convention       | Notes                  |
| ---- | --------- | ---------------- | ---------------------- |
| 4.9  | `[x]`     | ProductGrid      | Custom                 | Responsive product grid    |
| 4.10 | `[x]`     | QuantitySelector | Custom                 | +/- quantity input         |
| 4.11 | `[x]`     | AddToCartButton  | Custom + framer-motion | Cart action with animation |
| 4.12 | `[x]`     | CartDrawer       | Custom + vaul/drawer   | Slide-in cart summary      |
| 4.13 | `[x]`     | WishlistButton   | Custom                 | Heart/favorite toggle      |
| 4.14 | `[x]`     | CheckoutSteps    | Custom                 | Checkout process stepper   |

### 4E — Social / Community (0/8)

| #    | Component | Convention   | Notes  |
| ---- | --------- | ------------ | ------ |
| 4.15 | `[x]`     | Comment      | Custom | Comment card with replies |
| 4.16 | `[x]`     | CommentForm  | Custom | Comment input form        |
| 4.17 | `[x]`     | PostCard     | Custom | Social post display       |
| 4.18 | `[x]`     | ProfileCard  | Custom | User profile summary card |
| 4.19 | `[x]`     | FollowButton | Custom | Follow/unfollow toggle    |
| 4.20 | `[x]`     | ShareButton  | Custom | Share link with options   |
| 4.21 | `[x]`     | Reactions    | Custom | Emoji reaction bar        |
| 4.22 | `[x]`     | UserMenu     | Custom | User avatar dropdown menu |

---

## Phase 5: React API & Patterns Docs (Quality Pass) — **7/7 [x]**

The plan (§11) specifies a rich structure for each hook/API page. The current `react-data.ts` has basic data. Each page needs:

| #   | Task  | Description                                                                                                                                                      | File(s)                               |
| --- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| 5.1 | `[x]` | **Audit hook entries** — Compare `react-data.ts` against the 19 hooks listed in `components-list.md` (§React API & Patterns / React Hooks). Add missing entries. | `src/docs/react-basics/react-data.ts` |
| 5.2 | `[x]` | **Audit API entries** — Compare `react-data.ts` against the 15 APIs listed. Add missing.                                                                         | `src/docs/react-basics/react-data.ts` |
| 5.3 | `[x]` | **Add `Scenario` interface** — Per plan §11.3, add structured scenario data (problem, implementation, walkthrough) to each entry                                 | `src/docs/react-basics/react-data.ts` |
| 5.4 | `[x]` | **Add comparison tables** — "Why this hook vs alternatives" table per plan §11.2.9                                                                               | `src/docs/react-basics/react-data.ts` |
| 5.5 | `[x]` | **Add common patterns & pitfalls** — 3-5 patterns and pitfalls per hook/API                                                                                      | `src/docs/react-basics/react-data.ts` |
| 5.6 | `[x]` | **Add interactive simulations** — Plan §11.2.7 specifies async/await simulations with visual feedback for each hook. Build simulation components.                | `src/docs/react-basics/`              |
| 5.7 | `[x]` | **Create `api-doc.tsx`** — Plan references it but only `hook-doc.tsx` exists. Build or verify `ReactApiDoc` component.                                           | `src/docs/react-basics/api-doc.tsx`   |

---

## Phase 6: Frontend Roadmap (Quality Pass) — **7/7 [x]**

Plan §7 and §12 specify an interactive `@xyflow/react` DAG. The current `roadmap.tsx` is a Collapsible-based list, not a graph visualization.

| #   | Task  | Description                                                                                                                                   | File(s)                            |
| --- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 6.1 | `[x]` | **Create `nodes.ts`** — Define all nodes (position x/y, label, category, color) per 8 tiers from plan §12 + components-list.md                | `src/docs/roadmap/nodes.ts`        |
| 6.2 | `[x]` | **Create `edges.ts`** — Define directed edges between nodes (prerequisite → dependent)                                                        | `src/docs/roadmap/edges.ts`        |
| 6.3 | `[x]` | **Create `data.ts`** — Full metadata per node: description, resources, prerequisites, related topics                                          | `src/docs/roadmap/data.ts`         |
| 6.4 | `[x]` | **Create `node-drawer.tsx`** — Sheet/drawer that opens on node click showing metadata with "Mark as Complete" toggle (localStorage-persisted) | `src/docs/roadmap/node-drawer.tsx` |
| 6.5 | `[x]` | **Rewrite `roadmap.tsx`** — Use `@xyflow/react` (`ReactFlow`, `Controls`, `MiniMap`) with the above data files instead of Collapsible list    | `src/docs/roadmap/roadmap.tsx`     |
| 6.6 | `[x]` | **Add search** — Filter nodes by name from a search bar                                                                                       | `src/docs/roadmap/roadmap.tsx`     |
| 6.7 | `[x]` | **Add dark mode** — Ensure the ReactFlow canvas respects the site-wide theme toggle                                                           | `src/docs/roadmap/roadmap.tsx`     |

---

## Phase 7: Component Doc Pages (Quality Pass) — **6/6 [x]**

Plan §10 specifies rich doc pages. Current `component-doc.tsx` may be skeletal.

| #   | Task  | Description                                                                                                                       | File(s)                                                    |
| --- | ----- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 7.1 | `[x]` | **Verify props table** — Ensure each component's doc page shows a complete props table (name, type, default, description)         | `src/docs/component-doc.tsx` + `src/lib/component-data.ts` |
| 7.2 | `[x]` | **Verify live preview** — Ensure `component-previews.tsx` renders a preview for every component with prop controls                | `src/docs/component-previews.tsx`                          |
| 7.3 | `[x]` | **Add usage examples** — Each doc needs bulleted list of real-world scenarios                                                     | `src/lib/component-data.ts`                                |
| 7.4 | `[x]` | **Add tips** — Each doc needs tips on: provider requirement, accessibility, performance, gotchas                                  | `src/lib/component-data.ts`                                |
| 7.5 | `[x]` | **Add dependencies** — List required packages per component                                                                       | `src/lib/component-data.ts`                                |
| 7.6 | `[x]` | **Handle component errors gracefully** — If a component preview crashes, show a fallback error state instead of breaking the page | `src/docs/component-previews.tsx`                          |

---

## Phase 8: Home Page Polish — **6/6 [x]**

Plan §8 specifies hero, stats bar, category grid, feature highlights, quick start code block, footer.

| #   | Task  | Description                                                                                           | File(s)             |
| --- | ----- | ----------------------------------------------------------------------------------------------------- | ------------------- |
| 8.1 | `[x]` | **Hero background** — Add geometric abstract SVG pattern or gradient background                       | `src/docs/home.tsx` |
| 8.2 | `[x]` | **Stats bar** — "175+ Components · Radix-based · Accessible · Customizable · 12 Categories"           | `src/docs/home.tsx` |
| 8.3 | `[x]` | **Category grid** — 12 cards with Lucide icons (icon per plan §8.4), component counts, links          | `src/docs/home.tsx` |
| 8.4 | `[x]` | **Feature highlights** — 3 cards: Accessible, Customizable, Fully Typed with inline SVG illustrations | `src/docs/home.tsx` |
| 8.5 | `[x]` | **Quick start code block** — Inline code block showing import pattern                                 | `src/docs/home.tsx` |
| 8.6 | `[x]` | **Footer** — Links to each component category                                                         | `src/docs/home.tsx` |

---

## Phase 9: Sidebar & Navigation Polish — **4/4 [x]**

| #   | Task  | Description                                                                         | File(s)                |
| --- | ----- | ----------------------------------------------------------------------------------- | ---------------------- |
| 9.1 | `[x]` | **Search/filter input** — Add search at top of sidebar to filter components by name | `src/docs/sidebar.tsx` |
| 9.2 | `[x]` | **Category sticky headers** — Category headers stay visible within ScrollArea       | `src/docs/sidebar.tsx` |
| 9.3 | `[x]` | **Active indicator** — Current component is highlighted in sidebar                  | `src/docs/sidebar.tsx` |
| 9.4 | `[x]` | **Responsive mobile** — Sidebar becomes a drawer on mobile                          | `src/docs/sidebar.tsx` |

---

## Phase 10: Theme, Dark Mode, and Visual Consistency — **3/3 [x]**

| #    | Task  | Description                                                                                 | File(s)                                                        |
| ---- | ----- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 10.1 | `[x]` | **Verify dark mode toggle** — Ensure `next-themes` + toggle works on all pages              | `src/docs/theme-provider.tsx`, `src/docs/dark-mode-toggle.tsx` |
| 10.2 | `[x]` | **Verify CSS variables** — `globals.css` should have both `:root` and `.dark` variable sets | `src/app/globals.css`                                          |
| 10.3 | `[x]` | **Navbar responsiveness** — Verify mobile hamburger menu                                    | `src/docs/navbar.tsx`                                          |

---

## Phase 11: Final Validation — **5/5 [x]**

| #    | Task  | Description                                                    |
| ---- | ----- | -------------------------------------------------------------- |
| 11.1 | `[x]` | `npm run lint` — Zero errors                                   |
| 11.2 | `[x]` | `npm run typecheck` — Zero errors                              |
| 11.3 | `[x]` | `npm run build` — Successful production build                  |
| 11.4 | `[x]` | `npm run format` — Idempotent (second run produces no changes) |
| 11.5 | `[x]` | `npm run dev` — Dev server starts, all routes accessible       |

---

## Summary Dashboard

| Area                           | Done   | Total  | %        |
| ------------------------------ | ------ | ------ | -------- |
| Phase 0: Inventory & Audit     | 4      | 4      | 100%     |
| Phase 1: Public Assets         | 5      | 5      | 100%     |
| Phase 2: Registry Coverage     | 4      | 4      | 100%     |
| Phase 3: Component Revision    | 5      | 5      | 100%     |
| Phase 4A: Missing Effects      | 6      | 6      | 100%     |
| Phase 4B: Missing Data Display | 1      | 1      | 100%     |
| Phase 4C: Missing Feedback     | 1      | 1      | 100%     |
| Phase 4D: Missing E-Commerce   | 6      | 6      | 100%     |
| Phase 4E: Missing Social       | 8      | 8      | 100%     |
| Phase 5: React API Docs        | 7      | 7      | 100%     |
| Phase 6: Frontend Roadmap      | 7      | 7      | 100%     |
| Phase 7: Component Docs        | 6      | 6      | 100%     |
| Phase 8: Home Page Polish      | 6      | 6      | 100%     |
| Phase 9: Sidebar Polish        | 4      | 4      | 100%     |
| Phase 10: Theme                | 3      | 3      | 100%     |
| Phase 11: Final Validation     | 5      | 5      | 100%     |
| **Total**                      | **73** | **73** | **100%** |
