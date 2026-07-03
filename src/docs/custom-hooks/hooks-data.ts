export interface CustomHookEntry {
  id: string
  name: string
  description: string
  category: "Utility" | "DOM" | "State" | "Performance" | "Storage" | "UI" | "Animation"
  signature: string
  params: { name: string; type: string; description: string }[]
  returns: string
  usage: string
  example: string
  examples: string[]
  notes: string[]
}

export const customHooks: CustomHookEntry[] = [
  {
    id: "use-clipboard",
    name: "useClipboard",
    description: "Copies text to clipboard with visual feedback.",
    category: "DOM",
    signature: "const { copy, copied, error } = useClipboard({ timeout?: number })",
    params: [
      {
        name: "timeout",
        type: "number",
        description: "Duration in ms to keep `copied` as true (default: 2000).",
      },
    ],
    returns: "{ copy: (text: string) => Promise<void>, copied: boolean, error: Error | null }",
    usage: "Provides a copy function and tracks whether the copy was successful.",
    example: `const { copy, copied } = useClipboard()
return (
  <button onClick={() => copy("Hello")}>
    {copied ? "Copied!" : "Copy"}
  </button>
)`,
    examples: [
      `// Copy from input
const { copy, copied } = useClipboard()
const [value, setValue] = useState("")
return (
  <>
    <input value={value} onChange={e => setValue(e.target.value)} />
    <button onClick={() => copy(value)}>
      {copied ? "Copied!" : "Copy Input"}
    </button>
  </>
)`,
      `// Custom timeout
const { copy, copied } = useClipboard({ timeout: 1000 })
return <button onClick={() => copy("text")}>{copied ? "OK" : "Copy"}</button>`,
    ],
    notes: [
      "Requires a secure context (HTTPS or localhost) for navigator.clipboard.",
      "The copied state resets automatically after the timeout.",
      "Errors are caught and returned gracefully — no unhandled rejections.",
    ],
  },
  {
    id: "use-click-outside",
    name: "useClickOutside",
    description: "Detects clicks outside a referenced element.",
    category: "DOM",
    signature: "const ref = useClickOutside<T>(handler: (event) => void)",
    params: [
      {
        name: "handler",
        type: "(event: MouseEvent | TouchEvent) => void",
        description: "Callback when a click outside is detected.",
      },
    ],
    returns: "RefObject<T | null> — attach to the element you want to detect outside clicks on.",
    usage:
      "Returns a ref to attach to an element. The handler fires when clicks occur outside that element.",
    example: `const ref = useClickOutside<HTMLDivElement>(() => setIsOpen(false))
return <div ref={ref}>Menu content</div>`,
    examples: [
      `// Close modal
const modalRef = useClickOutside<HTMLDivElement>(() => setOpen(false))
return open && (
  <div ref={modalRef} className="modal">
    Click outside to close
  </div>
)`,
      `// Dropdown menu
const [open, setOpen] = useState(false)
const ref = useClickOutside<HTMLDivElement>(() => setOpen(false))
return (
  <div ref={ref}>
    <button onClick={() => setOpen(!open)}>Toggle</button>
    {open && <div className="dropdown">Options</div>}
  </div>
)`,
    ],
    notes: [
      "Handles both mouse and touch events for mobile support.",
      "Uses a ref to the handler to avoid stale closures.",
      "Works with any HTMLElement type via the generic parameter.",
    ],
  },
  {
    id: "use-countdown",
    name: "useCountdown",
    description: "Countdown timer that computes remaining time until a target date.",
    category: "Utility",
    signature:
      "const { days, hours, minutes, seconds, isExpired, totalSeconds } = useCountdown(targetDate)",
    params: [
      {
        name: "targetDate",
        type: "Date | string | number",
        description: "The target date to count down to.",
      },
    ],
    returns:
      "{ days: number, hours: number, minutes: number, seconds: number, isExpired: boolean, totalSeconds: number }",
    usage: "Accepts any date-like value and updates every second with the remaining time.",
    example: `const { days, hours, minutes, seconds, isExpired } = useCountdown("2025-12-31")
return isExpired ? <p>Expired</p> : <p>{days}d {hours}h {minutes}m {seconds}s</p>`,
    examples: [
      `// Sale banner
const { days, hours, minutes, seconds, isExpired } = useCountdown(saleEndDate)
if (isExpired) return <p>Sale ended</p>
return <p>Ends in {days}d {hours}h {minutes}m {seconds}s</p>`,
      `// Relative target
const target = new Date(Date.now() + 3600000) // 1 hour from now
const { totalSeconds, minutes, seconds } = useCountdown(target)
return <progress value={totalSeconds} max={3600} />`,
    ],
    notes: [
      "Recomputes the target date on change of the input.",
      "Returns isExpired as true when the target date is in the past.",
      "Uses setInterval internally and cleans up on unmount.",
    ],
  },
  {
    id: "use-debounce",
    name: "useDebounce",
    description: "Debounces a value or callback by a specified delay.",
    category: "Performance",
    signature: "const debouncedValue = useDebounce<T>(value: T, delay: number)",
    params: [
      { name: "value", type: "T", description: "The value to debounce." },
      { name: "delay", type: "number", description: "Delay in milliseconds." },
    ],
    returns: "T — the debounced value.",
    usage:
      "useDebounce delays updating a value until after a specified delay has passed since the last change.",
    example: `const [query, setQuery] = useState("")
const debouncedQuery = useDebounce(query, 300)
useEffect(() => { search(debouncedQuery) }, [debouncedQuery])`,
    examples: [
      `// Search input
const [search, setSearch] = useState("")
const debouncedSearch = useDebounce(search, 500)
const results = useQuery(debouncedSearch)`,
      `// Debounced callback
const save = useDebouncedCallback(async (data: Data) => {
  await api.save(data)
}, 1000)
return <input onChange={e => save({ text: e.target.value })} />`,
    ],
    notes: [
      "Also exports useDebouncedCallback for debouncing function calls directly.",
      "The debounced value updates only after the delay has elapsed without new changes.",
      "Cleanup of pending timers happens automatically on unmount or value change.",
    ],
  },
  {
    id: "use-disclosure",
    name: "useDisclosure",
    description: "Manages open/close state for modals, drawers, and popovers.",
    category: "State",
    signature:
      "const { isOpen, onOpen, onClose, onToggle, setIsOpen } = useDisclosure(initialState?)",
    params: [
      {
        name: "initialState",
        type: "boolean",
        description: "Initial open state (default: false).",
      },
    ],
    returns:
      "{ isOpen: boolean, onOpen: () => void, onClose: () => void, onToggle: () => void, setIsOpen: (value: boolean) => void }",
    usage: "Returns memoized handlers and the current state for UI disclosure patterns.",
    example: `const { isOpen, onOpen, onClose } = useDisclosure()
return (
  <>
    <button onClick={onOpen}>Open Modal</button>
    {isOpen && <Modal onClose={onClose}>Content</Modal>}
  </>
)`,
    examples: [
      `// Drawer
const { isOpen, onOpen, onClose } = useDisclosure()
return (
  <>
    <button onClick={onOpen}>Open Drawer</button>
    <Drawer open={isOpen} onClose={onClose}>Side content</Drawer>
  </>
)`,
      `// Controlled toggle
const { isOpen, onToggle } = useDisclosure(true)
return (
  <div>
    <button onClick={onToggle}>{isOpen ? "Hide" : "Show"}</button>
    {isOpen && <ExpandedContent />}
  </div>
)`,
    ],
    notes: [
      "All callbacks are stable via useCallback — safe to pass as props.",
      "Passing initialState allows starting in an open state.",
      "setIsOpen is available for imperative control when needed.",
    ],
  },
  {
    id: "use-document-title",
    name: "useDocumentTitle",
    description: "Sets the document title and optionally restores it on unmount.",
    category: "DOM",
    signature: "useDocumentTitle(title: string, preserveOnUnmount?: boolean)",
    params: [
      { name: "title", type: "string", description: "The new document title." },
      {
        name: "preserveOnUnmount",
        type: "boolean",
        description: "If true, leaves the title changed on unmount (default: false).",
      },
    ],
    returns: "void",
    usage:
      "Sets document.title and restores the previous title on unmount unless preserveOnUnmount is true.",
    example: `useDocumentTitle("Dashboard - My App")
return <div>Dashboard content</div>`,
    examples: [
      `// Dynamic title
const [count, setCount] = useState(0)
useDocumentTitle(\`Notifications (\${count})\`)`,
      `// Page component
function ProfilePage({ user }) {
  useDocumentTitle(user.name)
  return <div>Welcome, {user.name}</div>
}`,
    ],
    notes: [
      "Restores the previous title by default on unmount (useful for SPAs).",
      "Set preserveOnUnmount to true when navigating to a page that should keep the title.",
      "Works in both client and server contexts (no-op during SSR).",
    ],
  },
  {
    id: "use-event-listener",
    name: "useEventListener",
    description: "Generic event listener with type-safe overloads for window and element events.",
    category: "DOM",
    signature: "useEventListener<K>(eventName: K, handler, element?, options?)",
    params: [
      {
        name: "eventName",
        type: "K extends keyof WindowEventMap | HTMLElementEventMap",
        description: "The event name to listen for.",
      },
      { name: "handler", type: "(event) => void", description: "Event handler callback." },
      {
        name: "element",
        type: "EventTarget | null",
        description: "Target element (default: window).",
      },
      {
        name: "options",
        type: "AddEventListenerOptions",
        description: "Optional addEventListener options.",
      },
    ],
    returns: "void",
    usage:
      "Attaches an event listener to the specified element with automatic cleanup and stable handler references.",
    example: `useEventListener("keydown", (e) => {
  if (e.key === "Escape") close()
})`,
    examples: [
      `// Click outside
useEventListener("mousedown", handleClickOutside, overlayRef.current)`,
      `// Resize handler
useEventListener("resize", () => {
  setWidth(window.innerWidth)
})`,
    ],
    notes: [
      "Handler is stored in a ref to avoid unnecessary re-attachments.",
      "Defaults to window when no element is provided.",
      "Overloaded for Window and HTMLElement event maps with full type safety.",
    ],
  },
  {
    id: "use-hover",
    name: "useHover",
    description: "Tracks whether a DOM element is being hovered.",
    category: "DOM",
    signature: "const [ref, isHovered] = useHover<T>()",
    params: [],
    returns: "[RefObject<T | null>, boolean] — a ref to attach and the hover state.",
    usage: "Returns a ref and a boolean that is true when the element is hovered.",
    example: `const [ref, isHovered] = useHover<HTMLDivElement>()
return (
  <div ref={ref} className={isHovered ? "bg-blue-100" : "bg-white"}>
    Hover me
  </div>
)`,
    examples: [
      `// Tooltip trigger
const [ref, isHovered] = useHover<HTMLButtonElement>()
return (
  <div className="relative">
    <button ref={ref}>Hover me</button>
    {isHovered && <Tooltip>Additional info</Tooltip>}
  </div>
)`,
      `// Card highlight
const [ref, isHovered] = useHover<HTMLDivElement>()
return (
  <div ref={ref} className={\`card \${isHovered ? "shadow-lg" : "shadow"}\`}>
    Card content
  </div>
)`,
    ],
    notes: [
      "Listens to mouseenter and mouseleave events.",
      "Uses a ref to avoid re-renders on event listener attachment.",
      "The generic parameter ensures the ref is correctly typed.",
    ],
  },
  {
    id: "use-idle",
    name: "useIdle",
    description: "Detects when the user becomes idle based on inactivity.",
    category: "DOM",
    signature: "const isIdle = useIdle({ timeout?, events? })",
    params: [
      {
        name: "timeout",
        type: "number",
        description: "Inactivity timeout in ms (default: 300000 / 5 min).",
      },
      { name: "events", type: "string[]", description: "Events that reset the idle timer." },
    ],
    returns: "boolean — true when the user is idle.",
    usage: "Returns true when no user activity has been detected for the specified timeout period.",
    example: `const isIdle = useIdle({ timeout: 60000 })
return isIdle ? <ScreenSaver /> : <Dashboard />`,
    examples: [
      `// Auto-logout
const isIdle = useIdle({ timeout: 900000 }) // 15 min
useEffect(() => { if (isIdle) logout() }, [isIdle])`,
      `// Custom events
const isIdle = useIdle({ timeout: 30000, events: ["mousemove", "keydown", "click"] })
return <p>{isIdle ? "Are you still there?" : "Active"}</p>`,
    ],
    notes: [
      "Defaults to monitoring mouse, touch, keyboard, wheel, scroll, click, and focus events.",
      "The timer resets on any of the configured events.",
      "Cleanup of the timer and event listeners happens on unmount.",
    ],
  },
  {
    id: "use-infinite-scroll",
    name: "useInfiniteScroll",
    description: "Triggers a callback when the user scrolls near the bottom of a list.",
    category: "DOM",
    signature:
      "const { sentinelRef } = useInfiniteScroll({ onLoadMore, hasMore, threshold?, enabled? })",
    params: [
      {
        name: "onLoadMore",
        type: "() => void",
        description: "Callback when the threshold is reached.",
      },
      { name: "hasMore", type: "boolean", description: "Whether there is more data to load." },
      {
        name: "threshold",
        type: "number",
        description: "Distance from bottom in px (default: 200).",
      },
      {
        name: "enabled",
        type: "boolean",
        description: "Enable or disable the observer (default: true).",
      },
    ],
    returns: "{ sentinelRef: (node: HTMLDivElement | null) => void }",
    usage:
      "Place the sentinelRef on a div at the bottom of your list. The callback fires when it becomes visible.",
    example: `const { sentinelRef } = useInfiniteScroll({
  onLoadMore: () => fetchNextPage(),
  hasMore: hasNextPage,
})
return (
  <div>
    {items.map(item => <Item key={item.id} item={item} />)}
    <div ref={sentinelRef} />
  </div>
)`,
    examples: [
      `// With loading state
const { sentinelRef } = useInfiniteScroll({
  onLoadMore: loadMore,
  hasMore: !isFetching,
})
return (
  <div>
    {data.pages.map(page => page.items.map(item => <Item key={item.id} item={item} />))}
    {isFetching && <Spinner />}
    <div ref={sentinelRef} />
  </div>
)`,
      `// Enabled toggle
const [enabled, setEnabled] = useState(false)
const { sentinelRef } = useInfiniteScroll({
  onLoadMore: loadMore,
  hasMore,
  enabled,
})
return <div ref={sentinelRef} />`,
    ],
    notes: [
      "Uses IntersectionObserver internally for performant scroll detection.",
      "The sentinelRef is a callback ref, not a regular ref — it re-attaches when dependencies change.",
      "Disconnects the observer on unmount or when dependencies change.",
    ],
  },
  {
    id: "use-interval",
    name: "useInterval",
    description: "Declarative setInterval with cleanup.",
    category: "Utility",
    signature: "useInterval(callback: () => void, delay: number | null)",
    params: [
      {
        name: "callback",
        type: "() => void",
        description: "Function to call at each interval tick.",
      },
      { name: "delay", type: "number | null", description: "Interval in ms. Pass null to pause." },
    ],
    returns: "void",
    usage: "Runs the callback on a repeating interval. Pass null to pause and cleanup.",
    example: `const [count, setCount] = useState(0)
useInterval(() => setCount(c => c + 1), 1000)
return <p>{count}s elapsed</p>`,
    examples: [
      `// Pause on hover
const [isPaused, setIsPaused] = useState(false)
useInterval(() => tick(), isPaused ? null : 1000)
return <div onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>Timer</div>`,
      `// Polling
useInterval(() => { refetch() }, 30000)
return <Data data={data} />`,
    ],
    notes: [
      "Callback is stored in a ref to avoid stale closures.",
      "Passing null for delay pauses the interval and clears the timer.",
      "The interval is cleared on unmount automatically.",
    ],
  },
  {
    id: "use-intersection-observer",
    name: "useIntersectionObserver",
    description: "Observes element visibility with IntersectionObserver.",
    category: "DOM",
    signature:
      "const [ref, isIntersecting] = useIntersectionObserver<T>({ threshold?, root?, rootMargin?, triggerOnce? })",
    params: [
      {
        name: "threshold",
        type: "number | number[]",
        description: "Visibility threshold (default: 0).",
      },
      { name: "root", type: "Element | null", description: "Root element for the observer." },
      { name: "rootMargin", type: "string", description: "Root margin (default: '0px')." },
      {
        name: "triggerOnce",
        type: "boolean",
        description: "Only trigger once then disconnect (default: false).",
      },
    ],
    returns: "[RefObject<T | null>, boolean] — a ref to attach and the intersection state.",
    usage: "Attaches the ref to an element and returns whether it is intersecting the viewport.",
    example: `const [ref, isVisible] = useIntersectionObserver<HTMLDivElement>({ triggerOnce: true })
return (
  <div ref={ref}>
    {isVisible ? <ExpensiveComponent /> : <Placeholder />}
  </div>
)`,
    examples: [
      `// Lazy image
const [ref, isVisible] = useIntersectionObserver({ triggerOnce: true, rootMargin: "200px" })
return (
  <div ref={ref}>
    {isVisible ? <img src={src} alt="" /> : <Skeleton />}
  </div>
)`,
      `// Animation trigger
const [ref, isVisible] = useIntersectionObserver({ threshold: 0.5 })
return (
  <div ref={ref} className={isVisible ? "animate-fade-in" : "opacity-0"}>
    Animated content
  </div>
)`,
    ],
    notes: [
      "Uses triggerOnce for one-time observations to improve performance.",
      "The observer is disconnected on unmount to prevent memory leaks.",
      "Accepts all IntersectionObserver options for flexible use cases.",
    ],
  },
  {
    id: "use-is-first-render",
    name: "useIsFirstRender",
    description: "Detects whether the component is on its first render.",
    category: "Utility",
    signature: "const isFirstRender = useIsFirstRender()",
    params: [],
    returns: "boolean — true only during the first render.",
    usage: "Returns true on the initial render and false on all subsequent renders.",
    example: `const isFirst = useIsFirstRender()
useEffect(() => {
  if (isFirst) return
  console.log("Value changed:", value)
}, [value])`,
    examples: [
      `// Skip initial effect
const isFirst = useIsFirstRender()
useEffect(() => {
  if (isFirst) return
  analytics.track("filter_changed", { filter })
}, [filter])`,
      `// Conditional animation
const isFirst = useIsFirstRender()
return (
  <div className={isFirst ? "static" : "animate-slide-in"}>
    Content
  </div>
)`,
    ],
    notes: [
      "Uses a ref to track render count — does not cause re-renders.",
      "Returns true for the very first render, false forever after.",
      "Useful for skipping side effects on the initial mount.",
    ],
  },
  {
    id: "use-key-press",
    name: "useKeyPress",
    description:
      "Tracks whether a specific key is being pressed, or fires callbacks on key events.",
    category: "DOM",
    signature: "const isPressed = useKeyPress(targetKey: string)",
    params: [
      {
        name: "targetKey",
        type: "string",
        description: "The key to listen for (e.g. 'Escape', 'Enter').",
      },
    ],
    returns: "boolean — true while the key is pressed.",
    usage:
      "Returns true when the specified key is currently held down. Also exports useKeyPressEvent for callback-based usage.",
    example: `const isPressed = useKeyPress("Escape")
useEffect(() => { if (isPressed) close() }, [isPressed])`,
    examples: [
      `// Key press event
useKeyPressEvent("Escape", () => close(), () => console.log("released"))
return <div>Press Escape to close</div>`,
      `// Game controls
const up = useKeyPress("ArrowUp")
const down = useKeyPress("ArrowDown")
useEffect(() => { if (up) moveUp(); if (down) moveDown() }, [up, down])`,
    ],
    notes: [
      "useKeyPress tracks pressed state; useKeyPressEvent fires callbacks on keydown/keyup.",
      "Handles both keydown and keyup events for accurate state tracking.",
      "Only tracks a single key at a time — use multiple calls for combo keys.",
    ],
  },
  {
    id: "use-local-storage",
    name: "useLocalStorage",
    description: "Syncs a state value with localStorage.",
    category: "Storage",
    signature:
      "const { value, setValue, remove } = useLocalStorage<T>(key: string, initialValue: T)",
    params: [
      { name: "key", type: "string", description: "localStorage key." },
      { name: "initialValue", type: "T", description: "Default value if nothing is stored." },
    ],
    returns: "{ value: T, setValue: (value: T | (prev: T) => T) => void, remove: () => void }",
    usage: "Returns a value synced with localStorage and a setter that persists changes.",
    example: `const { value: name, setValue: setName } = useLocalStorage("name", "")
return <input value={name} onChange={e => setName(e.target.value)} />`,
    examples: [
      `// Theme preference
const { value: theme, setValue: setTheme } = useLocalStorage<"light" | "dark">("theme", "light")
useEffect(() => document.documentElement.className = theme, [theme])`,
      `// Form draft
const { value: draft, setValue: setDraft, remove } = useLocalStorage("draft", { title: "", body: "" })
return (
  <>
    <input value={draft.title} onChange={e => setDraft(p => ({ ...p, title: e.target.value }))} />
    <button onClick={remove}>Clear Draft</button>
  </>
)`,
    ],
    notes: [
      "Handles JSON serialization/deserialization automatically.",
      "Catches localStorage errors (quota exceeded, private browsing) gracefully.",
      "Has a remove function to clear the stored value and reset to initialValue.",
    ],
  },
  {
    id: "use-locked-body",
    name: "useLockedBody",
    description: "Locks body scroll when enabled, with scrollbar width compensation.",
    category: "DOM",
    signature: "useLockedBody(locked: boolean)",
    params: [{ name: "locked", type: "boolean", description: "Whether to lock body scrolling." }],
    returns: "void",
    usage:
      "Sets overflow: hidden on the body and compensates for scrollbar width to prevent layout shift.",
    example: `const [open, setOpen] = useState(false)
useLockedBody(open)
return <button onClick={() => setOpen(!open)}>Toggle Modal</button>`,
    examples: [
      `// Modal with lock
const { isOpen, onOpen, onClose } = useDisclosure()
useLockedBody(isOpen)
return isOpen && <Modal><button onClick={onClose}>Close</button></Modal>`,
      `// Mobile menu
const [menuOpen, setMenuOpen] = useState(false)
useLockedBody(menuOpen)
return (
  <div>
    <button onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
    {menuOpen && <MobileNav />}
  </div>
)`,
    ],
    notes: [
      "Captures and restores the original body overflow and paddingRight values.",
      "Prevents layout shift when the scrollbar disappears by adding padding.",
      "Cleans up on unmount to always restore body styles.",
    ],
  },
  {
    id: "use-media-query",
    name: "useMediaQuery",
    description: "Tracks whether a CSS media query matches.",
    category: "DOM",
    signature: "const matches = useMediaQuery(query: string)",
    params: [
      {
        name: "query",
        type: "string",
        description: "CSS media query string (e.g. '(min-width: 768px)').",
      },
    ],
    returns: "boolean — whether the query currently matches.",
    usage: "Returns true when the given CSS media query matches the current viewport.",
    example: `const isDesktop = useMediaQuery("(min-width: 1024px)")
return isDesktop ? <DesktopNav /> : <MobileNav />`,
    examples: [
      `// Responsive grid
const isMobile = useMediaQuery("(max-width: 767px)")
return <div className={isMobile ? "grid-cols-1" : "grid-cols-3"}>{items}</div>`,
      `// Reduced motion
const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)")
return <div className={prefersReducedMotion ? "no-animation" : "animated"} />`,
    ],
    notes: [
      "Uses window.matchMedia and listens for changes via the 'change' event.",
      "Initializes with the current match state to prevent flicker.",
      "Cleanup of the listener happens automatically on unmount.",
    ],
  },
  {
    id: "use-mobile",
    name: "useIsMobile",
    description: "Detects mobile viewport using a configured breakpoint.",
    category: "DOM",
    signature: "const isMobile = useIsMobile()",
    params: [],
    returns: "boolean — true if the viewport width is below the mobile breakpoint.",
    usage: "Uses MOBILE_BREAKPOINT from constants to determine mobile viewport.",
    example: `const isMobile = useIsMobile()
return isMobile ? <MobileLayout /> : <DesktopLayout />`,
    examples: [
      `// Conditional rendering
const isMobile = useIsMobile()
return (
  <div>
    {isMobile ? <BottomNav /> : <Sidebar />}
    <MainContent />
  </div>
)`,
      `// Touch interactions
const isMobile = useIsMobile()
return (
  <button
    onMouseDown={isMobile ? undefined : handleRightClick}
    onTouchStart={isMobile ? handleTap : undefined}
  >
    Interact
  </button>
)`,
    ],
    notes: [
      "Uses the MOBILE_BREAKPOINT constant from @/utils/constants for consistency.",
      "Returns undefined on first render to avoid hydration mismatches.",
      "The breakpoint check runs once and listens for window resize changes.",
    ],
  },
  {
    id: "use-online-status",
    name: "useOnlineStatus",
    description: "Tracks the browser's online/offline status.",
    category: "DOM",
    signature: "const isOnline = useOnlineStatus()",
    params: [],
    returns: "boolean — true when the browser is online.",
    usage: "Returns the current online status and updates when it changes.",
    example: `const isOnline = useOnlineStatus()
return (
  <div className={isOnline ? "text-green-600" : "text-red-600"}>
    {isOnline ? "Online" : "Offline"}
  </div>
)`,
    examples: [
      `// Queue offline actions
const isOnline = useOnlineStatus()
const queue = useRef<Action[]>([])
useEffect(() => {
  if (isOnline && queue.current.length > 0) {
    queue.current.forEach(a => execute(a))
    queue.current = []
  }
}, [isOnline])`,
      `// Connection banner
const isOnline = useOnlineStatus()
return !isOnline && <Banner variant="warning">You are offline</Banner>`,
    ],
    notes: [
      "Uses navigator.onLine for the initial value with a fallback to true for SSR.",
      "Listens to window 'online' and 'offline' events.",
      "Cleanup of event listeners happens on unmount.",
    ],
  },
  {
    id: "use-os",
    name: "useOS",
    description: "Detects the user's operating system from the user agent.",
    category: "Utility",
    signature: "const os = useOS()",
    params: [],
    returns: "'macOS' | 'Windows' | 'Linux' | 'iOS' | 'Android' | 'unknown'",
    usage: "Returns the detected OS based on navigator.userAgent parsing.",
    example: `const os = useOS()
if (os === "macOS") return <p>Use Cmd+Z to undo</p>
return <p>Use Ctrl+Z to undo</p>`,
    examples: [
      `// Download links
const os = useOS()
const downloadUrl = os === "macOS" ? "/dmg" : os === "Windows" ? "/exe" : "/linux"
return <a href={downloadUrl}>Download for {os}</a>`,
      `// Keyboard shortcuts display
const os = useOS()
const modKey = os === "macOS" ? "⌘" : "Ctrl"
return <p>{modKey} + S to save</p>`,
    ],
    notes: [
      "Runs once on mount — does not listen for changes.",
      "Parses userAgent directly, so it only works on the client side.",
      "Returns 'unknown' if the OS cannot be determined.",
    ],
  },
  {
    id: "use-pagination",
    name: "usePagination",
    description: "Generates a pagination range with ellipsis logic.",
    category: "Utility",
    signature:
      "const { totalPages, paginationRange, hasPrevious, hasNext, isFirstPage, isLastPage } = usePagination({ totalItems, pageSize, currentPage, siblingCount? })",
    params: [
      { name: "totalItems", type: "number", description: "Total number of items." },
      { name: "pageSize", type: "number", description: "Items per page." },
      { name: "currentPage", type: "number", description: "The current active page." },
      {
        name: "siblingCount",
        type: "number",
        description: "Number of sibling pages to show (default: 1).",
      },
    ],
    returns:
      "{ totalPages: number, currentPage: number, paginationRange: (number | '...')[], hasPrevious: boolean, hasNext: boolean, isFirstPage: boolean, isLastPage: boolean }",
    usage: "Computes page numbers with ellipsis for large page counts.",
    example: `const { paginationRange, hasPrevious, hasNext } = usePagination({
  totalItems: 100, pageSize: 10, currentPage: 1,
})
return (
  <div className="flex gap-1">
    <button disabled={!hasPrevious}>Prev</button>
    {paginationRange.map((page, i) =>
      page === "..." ? <span key={i}>...</span> : <button key={i}>{page}</button>
    )}
    <button disabled={!hasNext}>Next</button>
  </div>
)`,
    examples: [
      `// Full pagination component
const pagination = usePagination({ totalItems: 200, pageSize: 20, currentPage: page, siblingCount: 2 })
return (
  <nav className="pagination">
    <button onClick={() => setPage(p => p - 1)} disabled={!pagination.hasPrevious}>Prev</button>
    {pagination.paginationRange.map((p, i) =>
      p === "..." ? <span key={i}>...</span> : (
        <button key={i} onClick={() => setPage(p as number)} className={p === page ? "active" : ""}>
          {p}
        </button>
      )
    )}
    <button onClick={() => setPage(p => p + 1)} disabled={!pagination.hasNext}>Next</button>
  </nav>
)`,
      `// Minimal pagination
const { paginationRange, isFirstPage, isLastPage } = usePagination({
  totalItems: items.length, pageSize: 12, currentPage: page,
})
return <div>Page {page} of {paginationRange.length}</div>`,
    ],
    notes: [
      "Uses useMemo internally for efficient recomputation.",
      "Returns up to siblingCount * 2 + 5 page numbers plus ellipsis.",
      "Handles edge cases: small page counts, first/last page, and single page.",
    ],
  },
  {
    id: "use-previous",
    name: "usePrevious",
    description: "Stores the previous value of a variable across renders.",
    category: "Utility",
    signature: "const prevValue = usePrevious<T>(value: T)",
    params: [{ name: "value", type: "T", description: "The current value to track." }],
    returns: "T | undefined — the previous value.",
    usage: "Returns the value from the previous render. Returns undefined on the first render.",
    example: `const [count, setCount] = useState(0)
const prevCount = usePrevious(count)
return <p>Now: {count}, Before: {prevCount}</p>`,
    examples: [
      `// Detect change
const prevUserId = usePrevious(userId)
useEffect(() => {
  if (prevUserId !== userId) fetchUser(userId)
}, [userId])`,
      `// Directional animation
const prev = usePrevious(value)
const direction = value > prev ? "up" : "down"
return <div className={direction === "up" ? "animate-slide-up" : "animate-slide-down"}>{value}</div>`,
    ],
    notes: [
      "Returns undefined on the first render since there is no previous value.",
      "Uses a ref internally — does not cause re-renders.",
      "The value updates in useEffect, so it reflects the previous render cycle.",
    ],
  },
  {
    id: "use-raf",
    name: "useRaf",
    description: "Runs a callback on every requestAnimationFrame with delta time.",
    category: "Animation",
    signature: "useRaf(callback: (deltaTime: number) => void, active?: boolean)",
    params: [
      {
        name: "callback",
        type: "(deltaTime: number) => void",
        description: "Function called each frame with ms since last frame.",
      },
      {
        name: "active",
        type: "boolean",
        description: "Whether the loop is active (default: true).",
      },
    ],
    returns: "void",
    usage:
      "Calls the callback on every animation frame with the delta time since the previous frame.",
    example: `const [position, setPosition] = useState(0)
useRaf((dt) => setPosition(p => p + dt * 0.1))
return <div style={{ transform: \`translateX(\${position}px)\` }} />`,
    examples: [
      `// Smooth counter
const [count, setCount] = useState(0)
useRaf((dt) => setCount(c => Math.round(c + dt * 0.001)), running)
return <p>{count}</p>`,
      `// Animated progress
const [progress, setProgress] = useState(0)
useRaf((dt) => setProgress(p => Math.min(p + dt * 0.0005, 1)))
return <progress value={progress} />`,
    ],
    notes: [
      "Provides delta time in milliseconds for frame-rate-independent animations.",
      "Set active to false to pause the animation loop.",
      "Uses requestAnimationFrame with automatic cleanup on unmount.",
    ],
  },
  {
    id: "use-scroll-position",
    name: "useScrollPosition",
    description: "Tracks the current window scroll position.",
    category: "DOM",
    signature: "const { x, y } = useScrollPosition()",
    params: [],
    returns: "{ x: number, y: number } — current scroll positions.",
    usage: "Returns an object with the current window scrollX and scrollY values.",
    example: `const { y } = useScrollPosition()
return (
  <header className={y > 50 ? "shadow-md" : ""}>
    Sticky Header
  </header>
)`,
    examples: [
      `// Scroll-to-top button
const { y } = useScrollPosition()
return y > 300 && (
  <button className="fixed bottom-4 right-4" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
    ↑ Top
  </button>
)`,
      `// Parallax
const { y } = useScrollPosition()
return <div style={{ transform: \`translateY(\${y * 0.5}px)\` }}>Parallax content</div>`,
    ],
    notes: [
      "Uses a passive scroll listener for performance.",
      "Initializes with { x: 0, y: 0 } before hydration.",
      "Cleans up the scroll listener on unmount.",
    ],
  },
  {
    id: "use-session-storage",
    name: "useSessionStorage",
    description: "Syncs a state value with sessionStorage.",
    category: "Storage",
    signature:
      "const { value, setValue, remove } = useSessionStorage<T>(key: string, initialValue: T)",
    params: [
      { name: "key", type: "string", description: "sessionStorage key." },
      { name: "initialValue", type: "T", description: "Default value if nothing is stored." },
    ],
    returns: "{ value: T, setValue: (value: T | (prev: T) => T) => void, remove: () => void }",
    usage: "Returns a value synced with sessionStorage that persists only for the current session.",
    example: `const { value: tab, setValue: setTab } = useSessionStorage("activeTab", "overview")
return <Tabs value={tab} onValueChange={setTab}>...</Tabs>`,
    examples: [
      `// Form state persistence
const { value: formData, setValue: setFormData, remove } = useSessionStorage("checkout", {
  email: "", address: "", payment: ""
})
return (
  <>
    <input value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} />
    <button onClick={remove}>Clear</button>
  </>
)`,
      `// Wizard step
const { value: step, setValue: setStep } = useSessionStorage("wizardStep", 1)
return <Wizard currentStep={step} onStepChange={setStep} />`,
    ],
    notes: [
      "Same API as useLocalStorage but uses sessionStorage (cleared when tab closes).",
      "Handles JSON serialization and quota errors gracefully.",
      "Has a remove function to clear the stored value and reset to initialValue.",
    ],
  },
  {
    id: "use-timeout",
    name: "useTimeout",
    description: "Declarative setTimeout with cleanup.",
    category: "Utility",
    signature: "useTimeout(callback: () => void, delay: number | null)",
    params: [
      { name: "callback", type: "() => void", description: "Function to call after the delay." },
      {
        name: "delay",
        type: "number | null",
        description: "Delay in ms. Pass null to pause/cancel.",
      },
    ],
    returns: "void",
    usage: "Calls the callback once after the specified delay. Pass null to cancel.",
    example: `const [show, setShow] = useState(false)
useTimeout(() => setShow(true), 3000)
return show && <p>Appeared after 3 seconds</p>`,
    examples: [
      `// Auto-dismiss notification
const [visible, setVisible] = useState(true)
useTimeout(() => setVisible(false), 5000)
return visible && <Notification>Auto-closes in 5s</Notification>`,
      `// Delayed loading
const [ready, setReady] = useState(false)
useTimeout(() => setReady(true), 2000)
return ready ? <Content /> : <Skeleton />`,
    ],
    notes: [
      "Callback is stored in a ref to avoid stale closures.",
      "Passing null for delay cancels the timeout.",
      "The timeout is cleared on unmount to prevent memory leaks.",
    ],
  },
  {
    id: "use-toast",
    name: "useToast",
    description: "Toast notification system with imperative API.",
    category: "UI",
    signature: "const { toasts, toast, dismiss } = useToast()",
    params: [],
    returns:
      "{ toasts: ToasterToast[], toast: (props: Toast) => { id, dismiss, update }, dismiss: (id?: string) => void }",
    usage: "Returns the current toasts and methods to show/dismiss notifications.",
    example: `const { toast } = useToast()
return <button onClick={() => toast({ title: "Saved", description: "Changes saved successfully" })}>
  Save
</button>`,
    examples: [
      `// Toast with action
toast({
  title: "Deleted",
  description: "Item was deleted",
  action: { label: "Undo", onClick: () => undo() },
})`,
      `// Update toast
const { toast, dismiss } = useToast()
const { id } = toast({ title: "Uploading..." })
setTimeout(() => {
  toast.update(id, { title: "Done", description: "Upload complete" })
}, 2000)
return <button onClick={() => dismiss(id)}>Dismiss</button>`,
    ],
    notes: [
      "The imperative toast() function can be called outside of components.",
      "Returns an object with an id for programmatic updates and dismissal.",
      "Has a configurable TOAST_LIMIT and TOAST_REMOVE_DELAY from constants.",
    ],
  },
  {
    id: "use-toggle",
    name: "useToggle",
    description: "Boolean state with convenience toggle, setTrue, and setFalse handlers.",
    category: "State",
    signature: "const { value, toggle, setTrue, setFalse, setValue } = useToggle(initialValue?)",
    params: [
      { name: "initialValue", type: "boolean", description: "Initial state (default: false)." },
    ],
    returns:
      "{ value: boolean, toggle: () => void, setTrue: () => void, setFalse: () => void, setValue: (value: boolean) => void }",
    usage: "Simplifies boolean state management with named handlers for readability.",
    example: `const { value: isOn, toggle } = useToggle()
return <button onClick={toggle}>{isOn ? "ON" : "OFF"}</button>`,
    examples: [
      `// Accordion
const { value: isOpen, toggle } = useToggle()
return (
  <div>
    <button onClick={toggle}>{isOpen ? "Collapse" : "Expand"}</button>
    {isOpen && <div>Content</div>}
  </div>
)`,
      `// Feature flag
const { setTrue, setFalse } = useToggle()
return (
  <div onMouseEnter={setTrue} onMouseLeave={setFalse}>
    Hover to reveal
  </div>
)`,
    ],
    notes: [
      "All handlers are memoized with useCallback for stable references.",
      "setTrue and setFalse are explicit alternatives to toggle for clarity.",
      "setValue is included for full imperative control.",
    ],
  },
  {
    id: "use-window-size",
    name: "useWindowSize",
    description: "Tracks the current window width and height.",
    category: "DOM",
    signature: "const { width, height } = useWindowSize()",
    params: [],
    returns: "{ width: number, height: number } — current viewport dimensions.",
    usage: "Returns the current inner width and height of the browser window.",
    example: `const { width } = useWindowSize()
return <p>Window width: {width}px</p>`,
    examples: [
      `// Responsive component switch
const { width } = useWindowSize()
if (width < 640) return <MobileView />
if (width < 1024) return <TabletView />
return <DesktopView />`,
      `// Chart dimensions
const { width } = useWindowSize()
return (
  <Chart width={Math.min(width - 40, 1200)} height={400} />
)`,
    ],
    notes: [
      "Initializes with 0 on the server, then updates on the client to avoid hydration mismatch.",
      "Throttles resize events via passive listener.",
      "Cleanup of the resize listener happens on unmount.",
    ],
  },
]

export type CustomHookCategory =
  "Utility" | "DOM" | "State" | "Performance" | "Storage" | "UI" | "Animation"

export function getCustomHookById(id: string) {
  return customHooks.find((h) => h.id === id)
}

export function getCustomHooksByCategory() {
  const map: Record<string, CustomHookEntry[]> = {}
  for (const item of customHooks) {
    if (!map[item.category]) map[item.category] = []
    map[item.category].push(item)
  }
  return map
}
