export interface HookParam {
  name: string
  type: string
  description: string
}

export interface ReactHookEntry {
  id: string
  name: string
  description: string
  category: "Hooks" | "Legacy Hooks" | "APIs"
  signature: string
  params: HookParam[]
  usage: string
  example: string
  examples: string[]
  notes: string[]
}

export const reactHooks: ReactHookEntry[] = [
  {
    id: "use-state",
    name: "useState",
    description: "Returns a stateful value and a function to update it.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const [state, setState] = useState<S>(initialState: S | (() => S))",
    usage: "useState is called at the top of a functional component to add local state.",
    example: `const [count, setCount] = useState(0)
return <button onClick={() => setCount(c => c + 1)}>{count}</button>`,
    params: [
      { name: "initialState", type: "S | (() => S)", description: "The initial state value or a function that returns it." },
    ],
    examples: [
      `// Counter
const [count, setCount] = useState(0)
return <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>`,
      `// Form state
const [form, setForm] = useState({ name: "", email: "" })
const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }))`,
    ],
    notes: [
      "The setter function triggers a re-render when called with a different value.",
      "Pass a function to compute the initial state lazily.",
      "State updates are batched in React 18+.",
    ],
  },
  {
    id: "use-effect",
    name: "useEffect",
    description: "Performs side effects in function components.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "useEffect(effect: () => (() => void) | void, deps?: any[])",
    usage: "useEffect runs after every render by default, or only when dependencies change.",
    example: `useEffect(() => {
  document.title = \`Count: \${count}\`
  return () => { /* cleanup */ }
}, [count])`,
    params: [
      { name: "effect", type: "() => (() => void) | void", description: "The side effect function. Optionally returns a cleanup function." },
      { name: "deps", type: "any[]", description: "Dependency array. The effect re-runs only when dependencies change." },
    ],
    examples: [
      `// Subscription
useEffect(() => {
  const sub = source.subscribe(handleData)
  return () => sub.unsubscribe()
}, [])`,
      `// Timer
useEffect(() => {
  const timer = setInterval(() => tick(), 1000)
  return () => clearInterval(timer)
}, [])`,
    ],
    notes: [
      "The cleanup function runs on unmount and before re-running the effect.",
      "Empty dependency array runs the effect only once (on mount).",
      "Avoid missing dependencies — use the exhaustive-deps lint rule.",
    ],
  },
  {
    id: "use-ref",
    name: "useRef",
    description: "Returns a mutable ref object whose .current property persists across renders.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const ref = useRef<T>(initialValue: T)",
    usage: "useRef is commonly used to access DOM elements or store mutable values that don't trigger re-renders.",
    example: `const inputRef = useRef<HTMLInputElement>(null)
return <input ref={inputRef} />`,
    params: [
      { name: "initialValue", type: "T", description: "Initial value of ref.current." },
    ],
    examples: [
      `// Track renders
const renderCount = useRef(0)
renderCount.current += 1`,
      `// Previous value
const prev = useRef(value)
useEffect(() => { prev.current = value }, [value])`,
    ],
    notes: [
      "Changing .current does NOT cause a re-render.",
      "Use a callback ref for more control over ref attachment/detachment.",
      "In React 19, useRef requires an initial value argument.",
    ],
  },
  {
    id: "use-memo",
    name: "useMemo",
    description: "Returns a memoized value that only changes when dependencies change.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const value = useMemo<T>(factory: () => T, deps: any[])",
    usage: "useMemo avoids expensive calculations on every render.",
    example: `const sorted = useMemo(() => {
  return items.sort((a, b) => a.name.localeCompare(b.name))
}, [items])`,
    params: [
      { name: "factory", type: "() => T", description: "Function that computes the memoized value." },
      { name: "deps", type: "any[]", description: "Dependency array. Recomputes when dependencies change." },
    ],
    examples: [
      `// Filter list
const filtered = useMemo(
  () => items.filter(i => i.name.includes(query)),
  [items, query]
)`,
      `// Transform data
const chartData = useMemo(
  () => raw.map(d => ({ x: d.date, y: d.value })),
  [raw]
)`,
    ],
    notes: [
      "Only use for expensive computations — not for every derived value.",
      "React may still re-compute the value if it chooses to forget previous memoization.",
      "Passing no deps array computes on every render (pointless).",
    ],
  },
  {
    id: "use-callback",
    name: "useCallback",
    description: "Returns a memoized callback that only changes when dependencies change.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const cb = useCallback<T>(callback: T, deps: any[])",
    usage: "useCallback prevents unnecessary re-renders of child components that rely on reference equality.",
    example: `const handleClick = useCallback(() => {
  doSomething(a, b)
}, [a, b])`,
    params: [
      { name: "callback", type: "T", description: "The callback function to memoize." },
      { name: "deps", type: "any[]", description: "Dependency array. Returns a new function when dependencies change." },
    ],
    examples: [
      `// Event handler
const handleClick = useCallback(
  (id) => selectItem(id),
  [selectItem]
)`,
      `// API call
const fetchData = useCallback(
  async () => { const r = await api.get(id); setData(r) },
  [id]
)`,
    ],
    notes: [
      "useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).",
      "Always pair with React.memo on the child to see a benefit.",
      "Do NOT over-optimize — many callbacks can be inline without issues.",
    ],
  },
  {
    id: "use-context",
    name: "useContext",
    description: "Accepts a context object and returns the current context value.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const value = useContext<T>(context: React.Context<T>)",
    usage: "useContext lets you subscribe to React context without nesting consumers.",
    example: `const theme = useContext(ThemeContext)
return <div className={theme === 'dark' ? 'bg-black' : 'bg-white'} />`,
    params: [
      { name: "context", type: "React.Context<T>", description: "The context object created by createContext." },
    ],
    examples: [
      `// Theme context
const theme = useContext(ThemeContext)
return <div className={theme === 'dark' ? 'bg-black' : 'bg-white'} />`,
      `// Auth context
const { user, login, logout } = useContext(AuthContext)
return user ? <Dashboard /> : <Login />`,
    ],
    notes: [
      "Components using useContext re-render when the context value changes.",
      "Split large contexts into smaller, focused ones to minimize re-renders.",
      "For frequent updates, consider using a state manager or zustand.",
    ],
  },
  {
    id: "use-reducer",
    name: "useReducer",
    description: "An alternative to useState for complex state logic with multiple sub-values.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const [state, dispatch] = useReducer<R>(reducer: R, initialArg: any, init?: (arg) => any)",
    usage: "useReducer is preferred when the next state depends on the previous one, or for state machines.",
    example: `const reducer = (state, action) => {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 }
    default: return state
  }
}
const [state, dispatch] = useReducer(reducer, { count: 0 })`,
    params: [
      { name: "reducer", type: "(state, action) => state", description: "A reducer function that returns the next state." },
      { name: "initialArg", type: "any", description: "The initial state value." },
      { name: "init", type: "(initialArg) => any", description: "Optional lazy initializer function." },
    ],
    examples: [
      `// Counter reducer
const [state, dispatch] = useReducer(counterReducer, { count: 0 })
dispatch({ type: 'increment' })`,
      `// Todo list
const [todos, dispatch] = useReducer(todoReducer, [])
dispatch({ type: 'add', payload: { text: 'New task' } })`,
    ],
    notes: [
      "Pass an init function as the third argument for lazy initialization.",
      "dispatch identity is stable across renders (like useState's setter).",
      "Use with Immer for complex immutable state updates.",
    ],
  },
  {
    id: "use-layout-effect",
    name: "useLayoutEffect",
    description: "Fires synchronously after all DOM mutations but before the browser paints.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "useLayoutEffect(effect: () => (() => void) | void, deps?: any[])",
    usage: "useLayoutEffect is used for reading layout and synchronously re-rendering.",
    example: `useLayoutEffect(() => {
  const rect = ref.current.getBoundingClientRect()
  setHeight(rect.height)
}, [])`,
    params: [
      { name: "effect", type: "() => (() => void) | void", description: "Effect that runs synchronously after DOM mutations." },
      { name: "deps", type: "any[]", description: "Dependency array." },
    ],
    examples: [
      `// Measure element
useLayoutEffect(() => {
  const rect = ref.current.getBoundingClientRect()
  setHeight(rect.height)
}, [])`,
      `// Scroll position
useLayoutEffect(() => {
  window.scrollTo(0, 0)
}, [pathname])`,
    ],
    notes: [
      "Blocks visual updates until the effect runs — use sparingly.",
      "Prefer useEffect unless you need to measure DOM or prevent flicker.",
      "Run on the server: useLayoutEffect produces a warning — use useEffect instead.",
    ],
  },
  {
    id: "use-imperative-handle",
    name: "useImperativeHandle",
    description: "Customizes the instance value exposed to parent components when using ref.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "useImperativeHandle<R>(ref: Ref<R>, create: () => R, deps?: any[])",
    usage: "useImperativeHandle limits the parent's access to specific methods on the child.",
    example: `useImperativeHandle(ref, () => ({
  focus: () => inputRef.current?.focus(),
  clear: () => { inputRef.current!.value = '' },
}))`,
    params: [
      { name: "ref", type: "Ref<R>", description: "The ref forwarded from the parent." },
      { name: "create", type: "() => R", description: "Function that returns the instance to expose." },
      { name: "deps", type: "any[]", description: "Dependency array." },
    ],
    examples: [
      `// Focus input
useImperativeHandle(ref, () => ({ focus: () => input.current?.focus() }))`,
      `// Custom API
useImperativeHandle(ref, () => ({
  validate: () => isValid,
  reset: () => setValue(""),
  focus: () => input.current?.focus()
}))`,
    ],
    notes: [
      "Always used with forwardRef.",
      "Avoid imperative handles — prefer props for most use cases.",
      "Use for focus management, scroll control, or animation triggers.",
    ],
  },
  {
    id: "use-debug-value",
    name: "useDebugValue",
    description: "Displays a label for custom hooks in React DevTools.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "useDebugValue<T>(value: T, formatter?: (value: T) => string)",
    usage: "useDebugValue is a dev-only hook that improves the debugging experience for custom hooks.",
    example: `useDebugValue(isOnline ? 'Online' : 'Offline')`,
    params: [
      { name: "value", type: "T", description: "The value to display in React DevTools." },
      { name: "formatter", type: "(value: T) => string", description: "Optional formatter for expensive computations." },
    ],
    examples: [
      `// Online status
useDebugValue(isOnline ? 'Online' : 'Offline')`,
      `// With formatter
useDebugValue(date, d => d.toISOString())`,
    ],
    notes: [
      "Only works in development mode — has no effect in production.",
      "Pass a formatter function to avoid expensive computation when DevTools is not active.",
      "Useful for custom hooks that are reused across many components.",
    ],
  },
  {
    id: "use-transition",
    name: "useTransition",
    description: "Lets you mark a state update as non-urgent, keeping the UI responsive.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const [isPending, startTransition] = useTransition()",
    usage: "useTransition defers less important updates so the UI stays responsive to urgent input.",
    example: `const [isPending, startTransition] = useTransition()
startTransition(() => {
  setFilterQuery(input)
})`,
    params: [
    ],
    examples: [
      `// Tab switch
const [isPending, startTransition] = useTransition()
startTransition(() => setTab(newTab))`,
      `// Search
startTransition(() => setSearchResults(results))
return isPending ? <Spinner /> : <Results data={searchResults} />`,
    ],
    notes: [
      "Use for filtering, searching, or tab switching with large datasets.",
      "isPending is true while the transition is pending.",
      "Not available in React < 18.",
    ],
  },
  {
    id: "use-deferred-value",
    name: "useDeferredValue",
    description: "Lets you defer re-rendering a non-urgent part of the tree.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const deferredValue = useDeferredValue<T>(value: T)",
    usage: "useDeferredValue keeps the UI responsive by deferring re-renders of expensive components.",
    example: `const deferredQuery = useDeferredValue(query)
const suggestions = useMemo(() => search(deferredQuery), [deferredQuery])`,
    params: [
      { name: "value", type: "T", description: "The value to defer." },
    ],
    examples: [
      `// Deferred search
const deferred = useDeferredValue(query)
const results = useMemo(() => search(deferred), [deferred])`,
      `// Deferred list
const deferredItems = useDeferredValue(items)
return <ExpensiveList items={deferredItems} />`,
    ],
    notes: [
      "Similar to debouncing but built-in and works with React's scheduling.",
      "The deferred value lags behind the real value during urgent updates.",
      "Combine with Suspense for the best UX pattern.",
    ],
  },
  {
    id: "use-id",
    name: "useId",
    description: "Generates unique IDs for accessibility attributes.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const id = useId()",
    usage: "useId generates a stable unique ID that is consistent across server and client.",
    example: `const id = useId()
return <>
  <label htmlFor={id}>Name</label>
  <input id={id} />
</>`,
    params: [
    ],
    examples: [
      `// Form association
const id = useId()
return <><label htmlFor={id}>Name</label><input id={id} /></>`,
      `// ARIA attributes
const errorId = useId()
return <input aria-describedby={hasError ? errorId : undefined} />`,
    ],
    notes: [
      "Use for aria-describedby, aria-labelledby, and htmlFor associations.",
      "Works on both server and client without hydration mismatches.",
      "Not a CSS selector — do not use in CSS or querySelectors.",
    ],
  },
  {
    id: "memo",
    name: "React.memo",
    description: "A higher-order component that memoizes the rendered output.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const Memoized = React.memo(Component, areEqual?)",
    usage: "React.memo prevents re-renders when props haven't changed (shallow comparison).",
    example: `const ExpensiveList = React.memo(({ items }) => {
  return items.map(item => <div key={item.id}>{item.name}</div>)
})`,
    params: [
      { name: "Component", type: "React.ComponentType<P>", description: "The component to memoize." },
      { name: "areEqual", type: "(prevProps: P, nextProps: P) => boolean", description: "Optional custom comparison function." },
    ],
    examples: [
      `// Memoized component
const Profile = React.memo(({ user }) => (
  <div>{user.name}</div>
))`,
      `// With comparison
const List = React.memo(
  ({ items }) => items.map(i => <Item key={i.id} item={i} />),
  (prev, next) => prev.items.length === next.items.length
)`,
    ],
    notes: [
      "Pass a custom comparison function as the second argument.",
      "Only shallowly compares props — use useMemo for complex data.",
      "Over-optimizing with memo can be worse than no memoization.",
    ],
  },
  {
    id: "lazy",
    name: "React.lazy",
    description: "Lazy loads a component, loading it only when first rendered.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const LazyComponent = React.lazy(() => import('./MyComponent'))",
    usage: "React.lazy enables code splitting by dynamically importing components.",
    example: `const MarkdownEditor = React.lazy(() => import('./MarkdownEditor'))
return <Suspense fallback={<Spinner />}>
  <MarkdownEditor />
</Suspense>`,
    params: [
      { name: "import", type: "() => Promise<{ default: Component }>", description: "A function that returns a Promise resolving to a module with a default export." },
    ],
    examples: [
      `// Lazy load component
const HeavyChart = React.lazy(() => import('./HeavyChart'))
return <Suspense fallback={<Spinner />}><HeavyChart /></Suspense>`,
      `// Named export wrapper
const LazyComp = React.lazy(() =>
  import('./MyModule').then(m => ({ default: m.MyComponent }))
)`,
    ],
    notes: [
      "Must be wrapped in a <Suspense> boundary.",
      "Supports named exports via a wrapper module.",
      "Best paired with dynamic imports for route-level code splitting.",
    ],
  },
  {
    id: "suspense",
    name: "<Suspense>",
    description: "Lets you display a fallback while its children are loading.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "<Suspense fallback={<Loading />}>{children}</Suspense>",
    usage: "Suspense works with React.lazy, data fetching libraries, and concurrent features.",
    example: `<Suspense fallback={<Skeleton />}>
  <AsyncComponent />
</Suspense>`,
    params: [
      { name: "fallback", type: "ReactNode", description: "Content to display while children are loading." },
      { name: "children", type: "ReactNode", description: "Content to be loaded asynchronously." },
    ],
    examples: [
      `// With lazy
<Suspense fallback={<Skeleton />}>
  <LazyProfile userId={id} />
</Suspense>`,
      `// Nested boundaries
<Suspense fallback={<HeaderSkeleton />}>
  <Header />
  <Suspense fallback={<MainSkeleton />}>
    <MainContent />
  </Suspense>
</Suspense>`,
    ],
    notes: [
      "Multiple Suspense boundaries can nest for granular loading states.",
      "useTransition + Suspense prevents 'flash of loading' for tab switches.",
      "Not yet supported for general data fetching without a framework like Next.js.",
    ],
  },
  {
    id: "start-transition",
    name: "startTransition",
    description: "Marks a state update as a transition outside of a hook.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "import { startTransition } from 'react'",
    usage: "startTransition lets you mark non-urgent updates from outside a React component.",
    example: `startTransition(() => {
  setSearchResults(results)
})`,
    params: [
      { name: "scope", type: "() => void", description: "A function that calls setState functions to mark as transition." },
    ],
    examples: [
      `// Outside component
import { startTransition } from 'react'
startTransition(() => {
  setSearchQuery(input)
})`,
      `// Router transition
startTransition(() => {
  navigate('/dashboard')
})`,
    ],
    notes: [
      "Same as useTransition but usable outside React components.",
      "Use for event handlers that don't have access to the hook.",
      "Works with the same scheduling as useTransition.",
    ],
  },
  {
    id: "create-context",
    name: "createContext",
    description: "Creates a context that components can provide or consume.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const MyContext = createContext<T>(defaultValue: T)",
    usage: "createContext is used with Context.Provider and useContext for dependency injection.",
    example: `const ThemeContext = createContext('light')
return <ThemeContext.Provider value="dark">
  <App />
</ThemeContext.Provider>`,
    params: [
      { name: "defaultValue", type: "T", description: "Default value used when no Provider is found." },
    ],
    examples: [
      `// Theme context
const ThemeContext = createContext('light')
return <ThemeContext.Provider value="dark"><App /></ThemeContext.Provider>`,
      `// Multiple contexts
const UserContext = createContext(null)
const ThemeContext = createContext('light')
return (
  <UserContext.Provider value={user}>
    <ThemeContext.Provider value="dark">
      <App />
    </ThemeContext.Provider>
  </UserContext.Provider>
)`,
    ],
    notes: [
      "The defaultValue is used when a matching Provider is not found in the tree.",
      "Changing the context value re-renders all consumers.",
      "Avoid putting frequently changing values in context — consider zustand or jotai.",
    ],
  },
  {
    id: "forward-ref",
    name: "forwardRef",
    description: "Lets your component expose a DOM node to parent components via ref.",
    category: "APIs" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const FwdComponent = forwardRef<T, P>((props, ref) => { ... })",
    usage: "forwardRef passes a ref through to a child DOM element.",
    example: `const FancyInput = forwardRef<HTMLInputElement, Props>(
  ({ label, ...props }, ref) => (
    <div>
      <label>{label}</label>
      <input ref={ref} {...props} />
    </div>
  )
)`,
    params: [
      { name: "render", type: "(props: P, ref: Ref<T>) => ReactNode", description: "Render function receiving props and a ref." },
    ],
    examples: [
      `// Input with ref
const Input = forwardRef<HTMLInputElement, Props>(
  (props, ref) => <input ref={ref} {...props} />
)`,
      `// Imperative handle
const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef(null)
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => { inputRef.current.value = '' }
  }))
  return <input ref={inputRef} {...props} />
})`,
    ],
    notes: [
      "Combine with useImperativeHandle to expose a custom API.",
      "All shadcn/ui components use forwardRef.",
      "In React 19, ref is available as a regular prop — forwardRef may become less necessary.",
    ],
  },
  {
    id: "use-sync-external-store",
    name: "useSyncExternalStore",
    description: "Subscribes to an external store and returns its value, ensuring consistency.",
    category: "Hooks" as "Hooks" | "Legacy Hooks" | "APIs",
    signature: "const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)",
    usage: "useSyncExternalStore is used by libraries like Zustand and Redux to integrate with React's concurrent features.",
    example: `const todos = useSyncExternalStore(store.subscribe, store.getSnapshot)`,
    params: [
      { name: "subscribe", type: "(onStoreChange: () => void) => () => void", description: "Function to subscribe to store changes." },
      { name: "getSnapshot", type: "() => T", description: "Function that returns the current store value." },
      { name: "getServerSnapshot", type: "() => T", description: "Function that returns the snapshot for SSR." },
    ],
    examples: [
      `// Subscribe to store
const todos = useSyncExternalStore(
  store.subscribe,
  store.getSnapshot
)`,
      `// With server snapshot
const size = useSyncExternalStore(
  onStoreChange => { window.addEventListener('resize', onStoreChange); return () => window.removeEventListener('resize', onStoreChange) },
  () => window.innerWidth,
  () => 1024
)`,
    ],
    notes: [
      "Built for library authors — most app code doesn't need this directly.",
      "Provides tear-free reads even during concurrent rendering.",
      "The getServerSnapshot is required for SSR hydration.",
    ],
  },
]

export type ReactCategory = "Hooks" | "Legacy Hooks" | "APIs"

export function getReactDocById(id: string) {
  return reactHooks.find((h) => h.id === id)
}

export function getReactDocsByCategory() {
  const map: Record<string, ReactHookEntry[]> = {}
  for (const item of reactHooks) {
    if (!map[item.category]) map[item.category] = []
    map[item.category].push(item)
  }
  return map
}
