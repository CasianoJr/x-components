import type { VariantProps } from "class-variance-authority"

export type WithClassName<T = unknown> = T & { className?: string }
export type WithChildren<T = unknown> = T & { children?: React.ReactNode }
export type WithAsChild<T = unknown> = T & { asChild?: boolean }

export type StrictPropsWithChildren<P = unknown> = P & { children: React.ReactNode }

export type PolymorphicRef<T extends React.ElementType> =
  React.ComponentPropsWithRef<T>["ref"]

export type AsElement<T extends React.ElementType = "div"> = {
  as?: T
}

export type Orientation = "horizontal" | "vertical"

export type Size = "sm" | "default" | "lg" | "icon"

export type Variant = "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"

export type ColorScheme = "primary" | "secondary" | "success" | "warning" | "danger" | "info"

export type Side = "top" | "right" | "bottom" | "left"

export type Align = "start" | "center" | "end"

export interface PaginationState {
  page: number
  pageSize: number
  total: number
}

export interface SortState {
  column: string
  direction: "asc" | "desc"
}

export interface FilterState {
  column: string
  value: string
  operator: "eq" | "neq" | "contains" | "gt" | "gte" | "lt" | "lte"
}
