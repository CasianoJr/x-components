"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, type LucideIcon } from "lucide-react"

interface User {
  name: string
  email: string
  avatar: string
  role?: string
}

interface MenuItem {
  label: string
  icon?: LucideIcon
  href?: string
  onClick?: () => void
  separator?: boolean
}

interface UserMenuProps {
  user: User
  items: MenuItem[]
  align?: "start" | "end"
  className?: string
}

const UserMenu = React.forwardRef<HTMLDivElement, UserMenuProps>(
  ({ user, items, align = "end", className }, ref) => {
    return (
      <div ref={ref} className={cn("flex items-center", className)}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align={align}>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium leading-none">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
                {user.role && (
                  <span className="mt-1 inline-flex w-fit rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                    {user.role}
                  </span>
                )}
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {items.map((item, i) => {
              const Icon = item.icon
              return (
                <React.Fragment key={i}>
                  {item.separator && <DropdownMenuSeparator />}
                  <DropdownMenuItem asChild={!!item.href}>
                    {item.href ? (
                      <a href={item.href} className="flex items-center gap-2">
                        {Icon && <Icon className="h-4 w-4" />}
                        {item.label}
                      </a>
                    ) : (
                      <button className="flex w-full items-center gap-2" onClick={item.onClick}>
                        {Icon && <Icon className="h-4 w-4" />}
                        {item.label}
                      </button>
                    )}
                  </DropdownMenuItem>
                </React.Fragment>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    )
  },
)
UserMenu.displayName = "UserMenu"

export { UserMenu }
export type { User, MenuItem, UserMenuProps }
