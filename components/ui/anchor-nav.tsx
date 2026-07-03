import * as React from "react"
import { cn } from "@/lib/utils"

interface AnchorNavItem {
  id: string
  label: string
}

interface AnchorNavProps {
  items: AnchorNavItem[]
  className?: string
}

const AnchorNav = React.forwardRef<HTMLDivElement, AnchorNavProps>(
  ({ items, className }, ref) => {
    const [active, setActive] = React.useState(items[0]?.id ?? "")

    React.useEffect(() => {
      const observers: IntersectionObserver[] = []

      for (const item of items) {
        const el = document.getElementById(item.id)
        if (!el) continue

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActive(item.id)
            }
          },
          { rootMargin: "-80px 0px -60% 0px" },
        )
        observer.observe(el)
        observers.push(observer)
      }

      return () => {
        for (const obs of observers) obs.disconnect()
      }
    }, [items])

    const scrollTo = (id: string) => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }

    return (
      <nav ref={ref} className={cn("space-y-1", className)}>
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={cn(
              "block w-full rounded-md px-3 py-1.5 text-left text-sm transition-colors",
              active === item.id
                ? "bg-accent font-medium text-accent-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </nav>
    )
  },
)
AnchorNav.displayName = "AnchorNav"

export { AnchorNav, type AnchorNavItem }
