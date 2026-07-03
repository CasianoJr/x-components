"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { DarkModeToggle } from "./dark-mode-toggle"

const navLinks = [
  { href: "/components", label: "Components" },
  { href: "/react-basics", label: "React Basics" },
  { href: "/animations", label: "Animations" },
  { href: "/custom-hooks", label: "Custom Hooks" },
  { href: "/roadmap", label: "Roadmap" },
]

export function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="mx-auto flex h-14 max-w-screen-2xl items-center gap-4 px-4 lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          x-components
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-1.5 transition-colors",
                isActive(link.href)
                  ? "bg-accent font-medium text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DarkModeToggle />
        </div>
      </div>
    </header>
  )
}
