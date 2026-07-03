# Components List

> **Status:** ✅ = Exists in `components/ui/` · ⏳ = Planned / in progress · 📝 = Proposed (would be cool to have)
>
> **Docs Framework:** [Next.js](https://nextjs.org) with App Router (SSR/SSG for SEO)

---

## Layout & Structure

| Component   | Status | Description                                                |
| ----------- | ------ | ---------------------------------------------------------- |
| Container   | 📝     | Max-width centered wrapper for page content                |
| Section     | 📝     | Themed page section with optional title, subtitle, actions |
| Flex        | 📝     | Flexbox layout utility component                           |
| Grid        | 📝     | Responsive CSS grid layout component                       |
| Stack       | 📝     | Vertical/horizontal stack with consistent spacing          |
| Center      | 📝     | Centering utility (flex-based, horizontally + vertically)  |
| AspectRatio | ✅     | Display content at a defined ratio                         |
| Card        | ✅     | Container with header, content, footer slots               |
| Collapsible | ✅     | Expandable/collapsible section                             |
| Resizable   | ✅     | Resizable panels with handles                              |
| Separator   | ✅     | Visual divider (horizontal or vertical)                    |
| ScrollArea  | ✅     | Custom scrollable container                                |
| Sidebar     | ✅     | Application sidebar with navigation, collapsible sections  |

### Proposed Layout Additions

- **AppShell** — complete app layout shell (sidebar + topbar + content area)
- **Divider** — with label support ("or" dividers for forms)
- **Spacer** — flexible spacing utility with responsive props
- **Page** — page-level layout with breadcrumbs, title, actions

---

## Navigation

| Component          | Status | Description                                                  |
| ------------------ | ------ | ------------------------------------------------------------ |
| Accordion          | ✅     | Expandable content panels                                    |
| Breadcrumb         | ✅     | Navigation trail with auto-truncation                        |
| Command            | ✅     | Command palette / quick search (cmdk-based)                  |
| MenuBar            | ✅     | Horizontal application menu bar                              |
| NavigationMenu     | ✅     | Responsive navigation with dropdowns                         |
| Pagination         | ✅     | Page navigation with page numbers                            |
| Tabs               | ✅     | Tabbed content interface                                     |
| Steps / Stepper    | 📝     | Multi-step process indicator (vertical + horizontal)         |
| VerticalTabs       | 📝     | Side-aligned tab navigation                                  |
| Navbar / Topbar    | 📝     | Fixed top navigation bar with slots for logo, links, actions |
| SideNav            | 📝     | Collapsible side navigation with nested items                |
| BreadcrumbEnhanced | 📝     | Breadcrumb with dropdown for overflow items                  |
| Pager              | 📝     | Previous/next page navigation for docs                       |

### Proposed Navigation Additions

- **TreeView** — collapsible tree navigation for deeply nested content
- **AnchorNav** — table of contents / anchor link navigation (scroll-spy)
- **TabbedNav** — horizontal navigation that works like tabs but routes
- **Bottombar** — mobile bottom navigation bar

---

## Forms & Inputs

| Component   | Status | Description                                            |
| ----------- | ------ | ------------------------------------------------------ |
| Button      | ✅     | Versatile button with variants, sizes, icon support    |
| Checkbox    | ✅     | Checkbox input with label                              |
| Form        | ✅     | Form wrapper with validation context (react-hook-form) |
| Input       | ✅     | Text input field                                       |
| InputOTP    | ✅     | One-time password input                                |
| Label       | ✅     | Form label with error state support                    |
| RadioGroup  | ✅     | Radio button group                                     |
| Select      | ✅     | Native-like select with custom styling                 |
| Slider      | ✅     | Range slider input                                     |
| Switch      | ✅     | Toggle switch                                          |
| Textarea    | ✅     | Multi-line text input                                  |
| Toggle      | ✅     | On/off toggle button                                   |
| ToggleGroup | ✅     | Group of toggle buttons                                |

### Proposed Forms Additions

| Component       | Status | Description                                         |
| --------------- | ------ | --------------------------------------------------- |
| AutoComplete    | 📝     | Input with filtered suggestions dropdown            |
| Combobox        | 📝     | Select with search/filter (dialog or popover-based) |
| MultiSelect     | 📝     | Select multiple options with chips/tags             |
| DatePicker      | 📝     | Single date picker with calendar popover            |
| DateRangePicker | 📝     | Date range picker (start + end)                     |
| DateTimePicker  | 📝     | Date + time picker                                  |
| TimePicker      | 📝     | Time-only picker                                    |
| ColorPicker     | 📝     | Color swatch picker                                 |
| FileUpload      | 📝     | Drag-and-drop file upload with preview              |
| Dropzone        | 📝     | Standalone drag-and-drop zone                       |
| Rating          | 📝     | Star rating input                                   |
| PinInput        | 📝     | Digit-by-digit code entry (complements InputOTP)    |
| PhoneInput      | 📝     | Phone number input with country code selector       |
| SearchInput     | 📝     | Input with search icon, clear button, results       |
| TagInput        | 📝     | Enter tags/keywords with autocomplete               |
| Editable        | 📝     | Inline editable text (click to edit)                |
| SliderRange     | 📝     | Multi-thumb range slider                            |
| NumberInput     | 📝     | Numeric stepper input (up/down buttons)             |
| CurrencyInput   | 📝     | Currency-formatted input                            |
| MaskedInput     | 📝     | Input with mask pattern (phone, SSN, etc.)          |

---

## Data Display

| Component       | Status | Description                                               |
| --------------- | ------ | --------------------------------------------------------- |
| Avatar          | ✅     | User avatar with fallback initials                        |
| Badge           | ✅     | Inline status/label badge                                 |
| Calendar        | ✅     | Date calendar grid (single month)                         |
| Chart           | ✅     | Chart components (recharts-based)                         |
| Table           | ✅     | Accessible table with sort headers                        |
| Progress        | ✅     | Horizontal progress bar                                   |
| Skeleton        | ✅     | Loading placeholder                                       |
| Carousel        | ✅     | Content carousel with navigation                          |
| List            | 📝     | Bulleted/ordered list with icons                          |
| DescriptionList | 📝     | Key-value definition list                                 |
| Stat / StatCard | 📝     | Metrics display card with label, value, trend             |
| Timeline        | 📝     | Vertical event timeline                                   |
| DataTable       | 📝     | Full-featured table with sort, filter, pagination, select |
| TreeView        | 📝     | Expandable tree data display                              |
| EmptyState      | 📝     | "No data" placeholder with icon, message, action          |
| ActivityFeed    | 📝     | Chronological activity log                                |
| AvatarGroup     | 📝     | Stacked avatars with overflow count                       |
| StatusDot       | 📝     | Small colored status indicator dot                        |
| MetricCard      | 📝     | KPI card with icon, value, trend arrow                    |
| KanbanBoard     | 📝     | Drag-and-drop kanban board                                |

### Proposed Data Display Additions

- **MermaidRenderer** — render Mermaid diagrams
- **CodeBlock** — syntax-highlighted code block with copy button
- **Highlight** — text highlight/mark with variants
- **Image** — optimized image with blur placeholder, zoom
- **ImageGallery** — image grid/slider gallery
- **Video** — video player wrapper
- **CountUp** — animated counter (numbers counting up)
- **TypewriterText** — ✅ exists as `components/typing-animation.tsx`

---

## Feedback & Notifications

| Component        | Status | Description                                              |
| ---------------- | ------ | -------------------------------------------------------- |
| Alert            | ✅     | Static alert/info banner                                 |
| AlertDialog      | ✅     | Confirmation modal (alert role)                          |
| Sonner           | ✅     | Sonner-based toast system                                |
| Toast            | ✅     | Toast notification system (reducer-based)                |
| Toaster          | ✅     | Toast container                                          |
| Banner           | 📝     | Top-of-page announcement banner (dismissible)            |
| Callout          | 📝     | Inline callout with icon (info, warning, error, success) |
| Spinner          | 📝     | Loading spinner (size variants)                          |
| SpinnerButton    | 📝     | Button with loading spinner state                        |
| ProgressCircular | 📝     | Circular progress indicator                              |
| ProgressSteps    | 📝     | Multi-step progress tracker                              |
| NotificationBell | 📝     | Bell icon with badge + dropdown notification list        |
| InlineMessage    | 📝     | Inline validation message (error, help, success)         |
| Highlight        | 📝     | Animated highlight for new/changed content               |

### Proposed Feedback Additions

- **ConfirmDialog** — simplified confirm/cancel dialog (built on AlertDialog)
- **PromptDialog** — dialog that asks for text input
- **Drawer** — ✅ exists, used for mobile feedback panels
- **LoadingOverlay** — full-page or section-level loading overlay
- **SkeletonCard** — pre-composed skeleton for common card layouts
- **SkeletonTable** — pre-composed skeleton for table layouts

---

## Overlay & Modals

| Component          | Status | Description                          |
| ------------------ | ------ | ------------------------------------ |
| ContextMenu        | ✅     | Right-click context menu             |
| Dialog             | ✅     | Modal dialog with overlay            |
| Drawer             | ✅     | Slide-in panel from edge             |
| DropdownMenu       | ✅     | Dropdown menu trigger                |
| HoverCard          | ✅     | Preview card on hover                |
| Popover            | ✅     | Floating content popup               |
| Sheet              | ✅     | Side sheet panel (mobile-friendly)   |
| Tooltip            | ✅     | Simple tooltip on hover              |
| BottomSheet        | 📝     | Mobile bottom sheet (gesture-driven) |
| Tour / Walkthrough | 📝     | Product tour overlay with steps      |
| Spotlight          | 📝     | Focus spotlight on specific element  |
| OnboardingFlow     | 📝     | Multi-step onboarding overlay        |

### Proposed Overlay Additions

- **Modal** — simplified Dialog for common use (confirm, info)
- **FullscreenModal** — fullscreen takeover dialog
- **SlideOver** — slide-in panel (complements Sheet/Drawer)
- **ToastEnhanced** — toast with action buttons, progress bar, undo
- **NotificationCenter** — centralized notification list panel

---

## Surfaces

| Component | Status | Description                              |
| --------- | ------ | ---------------------------------------- |
| Card      | ✅     | ✅ already listed in Layout              |
| Sheet     | ✅     | ✅ already listed in Overlay             |
| Sidebar   | ✅     | ✅ already listed in Layout              |
| Panel     | 📝     | Generic content panel with header/footer |
| Toolbar   | 📝     | Horizontal action toolbar                |
| StatusBar | 📝     | Bottom status bar                        |
| InfoBar   | 📝     | Contextual info bar above content        |

---

## Typography

| Component       | Status | Description                               |
| --------------- | ------ | ----------------------------------------- |
| Heading         | 📝     | Typography heading with hierarchy (h1-h6) |
| Text            | 📝     | Body text with size/weight/color props    |
| Code            | 📝     | Inline code styling                       |
| Pre / CodeBlock | 📝     | Code block with syntax highlighting       |
| Blockquote      | 📝     | Styled blockquote                         |
| Kbd             | 📝     | Keyboard key styling                      |
| List            | 📝     | Styled ordered/unordered lists            |
| Mark            | 📝     | Highlighted/marked text                   |
| Lead            | 📝     | Lead/hero paragraph text                  |
| Small           | 📝     | Small/caption text                        |
| Muted           | 📝     | Muted/de-emphasized text                  |

---

## Hooks

All hooks live in `hooks/` and are re-exported from `hooks/index.ts`.

| Hook                    | Status | Description                                         |
| ----------------------- | ------ | --------------------------------------------------- |
| useIsMobile             | ✅     | Detect mobile viewport (in `hooks/`)                |
| useToast                | ✅     | Toast state management (in `hooks/`)                |
| useClipboard            | ✅     | Copy to clipboard with timeout feedback             |
| useClickOutside         | ✅     | Detect clicks outside a ref element                 |
| useCountdown            | ✅     | Countdown timer to a target date                    |
| useDebounce             | ✅     | Debounce a value with configurable delay            |
| useDisclosure           | ✅     | Open/close/toggle state for modals, drawers         |
| useDocumentTitle        | ✅     | Set and restore document title                      |
| useEventListener        | ✅     | Generic typed event listener wrapper                |
| useHover                | ✅     | Detect hover state via ref                          |
| useIdle                 | ✅     | Detect user idle state with configurable timeout    |
| useInfiniteScroll       | ✅     | IntersectionObserver-based infinite scroll trigger  |
| useInterval             | ✅     | setInterval with dynamic delay control              |
| useIntersectionObserver | ✅     | Element visibility detection                        |
| useIsFirstRender        | ✅     | Check if current render is the first                |
| useKeyPress             | ✅     | Keyboard event listener for specific keys           |
| useLocalStorage         | ✅     | localStorage with SSR safety and JSON serialization |
| useLockedBody           | ✅     | Lock body scroll (for modals/drawers)               |
| useMediaQuery           | ✅     | Responsive breakpoint detection                     |
| useOnlineStatus         | ✅     | Track navigator.onLine status                       |
| useOS                   | ✅     | Detect operating system from user agent             |
| usePagination           | ✅     | Pagination range calculation with ellipsis          |
| usePrevious             | ✅     | Store previous value ref                            |
| useRaf                  | ✅     | requestAnimationFrame callback with delta time      |
| useScrollPosition       | ✅     | Track window scroll X/Y                             |
| useSessionStorage       | ✅     | sessionStorage with SSR safety                      |
| useTimeout              | ✅     | setTimeout with dynamic delay control               |
| useToggle               | ✅     | Boolean toggle with setTrue/setFalse helpers        |
| useWindowSize           | ✅     | Track window inner dimensions                       |

---

## Utils

All utilities live in `utils/` and are re-exported from `utils/index.ts`.

| Utility             | Status | Description                               |
| ------------------- | ------ | ----------------------------------------- |
| cn                  | ✅     | className utility (clsx + tailwind-merge) |
| formatDate          | ✅     | Locale-aware date formatting              |
| formatRelativeDate  | ✅     | Human-readable relative time              |
| formatNumber        | ✅     | Locale-aware number formatting            |
| formatCompactNumber | ✅     | Compact number notation (1.2K, 3.4M)      |
| formatCurrency      | ✅     | Locale-aware currency formatting          |
| formatPercentage    | ✅     | Percentage formatting                     |
| truncate            | ✅     | String truncation with ellipsis           |
| slugify             | ✅     | URL-friendly string conversion            |
| capitalize          | ✅     | First letter capitalization               |
| pluralize           | ✅     | Singular/plural word selection            |
| BREAKPOINTS         | ✅     | Responsive breakpoint constants           |
| KEYBOARD_KEYS       | ✅     | Common keyboard key constants             |

---

## Effects & Animation

All animation components live in `components/effects/`.

| Component         | Status | Description                                       |
| ----------------- | ------ | ------------------------------------------------- |
| TypingAnimation   | ✅     | Typewriter text effect (in `components/effects/`) |
| FadeIn            | 📝     | Fade-in on scroll / mount                         |
| SlideIn           | 📝     | Slide-in from any direction                       |
| ScaleIn           | 📝     | Scale animation on mount                          |
| Stagger           | 📝     | Stagger children animation                        |
| Reveal            | 📝     | Scroll reveal animation                           |
| Parallax          | 📝     | Parallax scroll effect                            |
| AnimatedCounter   | 📝     | Animated number counter                           |
| AnimatedCheckmark | 📝     | Success checkmark animation                       |
| Motion            | 📝     | General-purpose motion wrapper (framer-motion)    |

---

## Data Visualization (Expanded)

| Component        | Status | Description                          |
| ---------------- | ------ | ------------------------------------ |
| Chart            | ✅     | Recharts-based chart components      |
| Gauge            | 📝     | Circular gauge / speedometer         |
| ProgressRing     | 📝     | Circular progress ring               |
| RadialBar        | 📝     | Radial bar chart                     |
| Funnel           | 📝     | Funnel chart                         |
| Heatmap          | 📝     | Heatmap grid                         |
| Sparkline        | 📝     | Inline mini line chart               |
| WordCloud        | 📝     | Word cloud visualization             |
| Map              | 📝     | Geographic map component             |
| ComparisonSlider | 📝     | Before/after image comparison slider |

---

## E-Commerce

| Component        | Status | Description                           |
| ---------------- | ------ | ------------------------------------- |
| ProductCard      | 📝     | Product display card                  |
| ProductGrid      | 📝     | Responsive product grid               |
| Price            | 📝     | Formatted price display               |
| QuantitySelector | 📝     | +/- quantity input                    |
| AddToCartButton  | 📝     | Cart action button with animation     |
| CartDrawer       | 📝     | Slide-in cart summary                 |
| StarRating       | 📝     | Product star rating (display + input) |
| ReviewCard       | 📝     | Customer review display               |
| WishlistButton   | 📝     | Heart/favorite toggle button          |
| CheckoutSteps    | 📝     | Checkout process stepper              |

---

## Social / Community

| Component    | Status | Description                    |
| ------------ | ------ | ------------------------------ |
| Comment      | 📝     | Comment card with replies      |
| CommentForm  | 📝     | Comment input form             |
| PostCard     | 📝     | Social post display            |
| ProfileCard  | 📝     | User profile summary card      |
| FollowButton | 📝     | Follow/unfollow toggle         |
| ShareButton  | 📝     | Share link button with options |
| Reactions    | 📝     | Emoji reaction bar             |
| UserMenu     | 📝     | User avatar dropdown menu      |

---

## Full Existing Inventory (52 files)

For reference, here are all **48 existing components** in `components/ui/`:

```
accordion       alert-dialog    alert           aspect-ratio
avatar          badge           breadcrumb      button
calendar        card            carousel        chart
checkbox        collapsible     command         context-menu
dialog          drawer          dropdown-menu   form
hover-card      input-otp       input           label
menubar         navigation-menu pagination      popover
progress        radio-group     resizable       scroll-area
select          separator       sheet           sidebar
skeleton        slider          sonner          switch
table           tabs            textarea        toast
toaster         toggle-group    toggle          tooltip
```

Plus 2 custom components at `components/` root:

```
back-to-top     footer
```

Plus 1 animation component at `components/effects/`:

```
typing-animation
```

Plus **29 hooks** in `hooks/`:

```
use-mobile          use-toast           use-clipboard       use-click-outside
use-countdown       use-debounce        use-disclosure      use-document-title
use-event-listener  use-hover           use-idle            use-infinite-scroll
use-interval        use-intersection-observer               use-is-first-render
use-key-press       use-local-storage   use-locked-body     use-media-query
use-online-status   use-os              use-pagination      use-previous
use-raf             use-scroll-position use-session-storage use-timeout
use-toggle          use-window-size
```

Plus **13 utilities** in `utils/`:

```
cn                  formatDate          formatRelativeDate  formatNumber
formatCompactNumber formatCurrency      formatPercentage    truncate
slugify             capitalize          pluralize           BREAKPOINTS
KEYBOARD_KEYS
```

---

## React API & Patterns

Documentation reference documenting every React built-in hook and API. All documented in `src/docs/react-basics/` with interactive async simulations.

### React Hooks (Built-in)

| Hook                 | Category    | Since      | Description                                    |
| -------------------- | ----------- | ---------- | ---------------------------------------------- |
| useState             | State       | React 16.8 | Local component state with lazy initialization |
| useReducer           | State       | React 16.8 | Complex state logic with reducer pattern       |
| useOptimistic        | State       | React 19   | Optimistic state updates for async actions     |
| useEffect            | Effect      | React 16.8 | Side effects, subscriptions, and cleanup       |
| useLayoutEffect      | Effect      | React 16.8 | Synchronous layout effects before paint        |
| useInsertionEffect   | Effect      | React 18   | CSS-in-JS injection effects                    |
| useRef               | Ref         | React 16.8 | Mutable references to DOM elements or values   |
| useImperativeHandle  | Ref         | React 16.8 | Customize ref handle exposed to parent         |
| useContext           | Context     | React 16.8 | Consume React context value                    |
| useMemo              | Performance | React 16.8 | Memoized computed values                       |
| useCallback          | Performance | React 16.8 | Memoized callback functions                    |
| useTransition        | Performance | React 18   | Non-blocking state transitions                 |
| useDeferredValue     | Performance | React 18   | Defer re-rendering of non-urgent UI            |
| useId                | Other       | React 18   | Generate unique IDs for accessibility          |
| useSyncExternalStore | Other       | React 18   | Subscribe to external stores                   |
| useDebugValue        | Other       | React 16.8 | Debug label for custom hooks in DevTools       |
| use                  | Other       | React 19   | Read promise/context resources inline          |
| useFormStatus        | Other       | React 19   | Read form submission status                    |
| useActionState       | Other       | React 19   | Manage form action state                       |

### React APIs & Patterns

| API             | Category       | Since      | Description                                     |
| --------------- | -------------- | ---------- | ----------------------------------------------- |
| Suspense        | Async          | React 16.6 | Declarative loading states for async operations |
| lazy            | Code Splitting | React 16.6 | Lazy-load components with dynamic imports       |
| ErrorBoundary   | Error Handling | React 16.0 | Catch and display React render errors           |
| createPortal    | DOM            | React 16.0 | Render children outside parent DOM hierarchy    |
| createContext   | Context        | React 16.3 | Create shared context objects                   |
| forwardRef      | Ref            | React 16.3 | Forward refs to child components                |
| memo            | Performance    | React 16.6 | Component memoization for pure components       |
| Fragment        | Composition    | React 16.2 | Group children without extra DOM nodes          |
| StrictMode      | Development    | React 16.3 | Highlight potential problems in development     |
| startTransition | Performance    | React 18   | Mark state updates as non-urgent                |
| flushSync       | Performance    | React 18   | Force synchronous DOM updates                   |
| createElement   | Core           | React 0.14 | Create React elements (JSX alternative)         |
| cloneElement    | Core           | React 0.14 | Clone and modify React elements                 |
| Children        | Core           | React 0.14 | Utilities for working with children prop        |
| isValidElement  | Core           | React 0.14 | Check if value is a valid React element         |

---

## Frontend Roadmap

Interactive DAG built with `@xyflow/react` showing the complete frontend learning path, inspired by [roadmap.sh/frontend](https://roadmap.sh/frontend). Accessible at `/roadmap`.

### Roadmap Tiers

| Tier | Category            | Topics                                                                                        | Description                                         |
| ---- | ------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| 1    | **Internet**        | How the Internet Works, What is HTTP, Browsers, DNS, Hosting                                  | Foundation: how the web works at the protocol level |
| 2    | **HTML**            | Semantics, Forms & Validation, Accessibility, SEO Basics                                      | Markup structure and standards                      |
| 2    | **CSS**             | Selectors, Box Model, Flexbox, Grid, Responsive Design, Transitions, Tailwind CSS             | Styling, layout, and design systems                 |
| 3    | **JavaScript**      | Syntax, DOM Manipulation, Fetch API, ES6+, Modules, Async/Await, TypeScript, Package Managers | Core language and tooling                           |
| 4    | **Version Control** | Git Basics, GitHub, Branching Strategies                                                      | Collaborative development workflow                  |
| 4    | **Build Tools**     | Vite, Webpack, ESBuild, npm/yarn/pnpm                                                         | Module bundling and task running                    |
| 5    | **Frameworks**      | React, Next.js, Vue, Angular, Svelte                                                          | Frontend frameworks and meta-frameworks             |
| 6    | **Testing**         | Vitest, Testing Library, Playwright, E2E                                                      | Testing strategies and tools                        |
| 6    | **Web APIs**        | REST, GraphQL, WebSockets, Auth, Storage                                                      | Browser and network APIs                            |
| 7    | **Deployment**      | CI/CD, Vercel, Netlify, Docker                                                                | Hosting and delivery pipelines                      |
| 8    | **Advanced**        | Performance, Security, Monorepos, PWA, WebAssembly                                            | Expert-level topics                                 |

### Node Interaction

| Action           | Behavior                                                                                              |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Click node       | Opens a Sheet (drawer from right) with full description, resources, prerequisites, and related topics |
| Mark as Complete | Toggle checkbox in the drawer; state persisted in localStorage                                        |
| Search           | Filter nodes by name from the search bar at the top                                                   |
| Zoom / Pan       | React Flow built-in controls + MiniMap                                                                |
| Dark Mode        | Respects the site-wide theme toggle                                                                   |

---

| Category | Existing | Proposed | Total |
|---|---|---|---|---|
| Layout & Structure | 7 | 5 | 12 |
| Navigation | 7 | 7 | 14 |
| Forms & Inputs | 13 | 19 | 32 |
| Data Display | 8 | 16 | 24 |
| Feedback & Notifications | 5 | 10 | 15 |
| Overlay & Modals | 8 | 6 | 14 |
| Typography | — | 11 | 11 |
| Hooks | 29 | — | 29 |
| Utils | 13 | — | 13 |
| Effects & Animation | 1 | 9 | 10 |
| Data Visualization | 1 | 7 | 8 |
| E-Commerce | — | 8 | 8 |
| Social / Community | — | 7 | 7 |
| React API & Patterns | 34 | — | 34 |
| Frontend Roadmap | 1 | — | 1 |
| **Total** | **127** | **105** | **232** |

---

_Last updated: 2026-07-02_ · Added React API docs, Frontend Roadmap, hooks, utils, effects reorganization
