"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "@/components/ui/drawer"

interface BottomSheetProps {
  title?: string
  description?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

const BottomSheet = React.forwardRef<HTMLDivElement, BottomSheetProps>(
  ({ title, description, open, onOpenChange, children, footer, className }, _ref) => {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className={cn("", className)}>
          {(title || description) && (
            <DrawerHeader>
              {title && <DrawerTitle>{title}</DrawerTitle>}
              {description && <DrawerDescription>{description}</DrawerDescription>}
            </DrawerHeader>
          )}
          <div className="px-4 pb-4">{children}</div>
          {footer && <DrawerFooter>{footer}</DrawerFooter>}
        </DrawerContent>
      </Drawer>
    )
  },
)
BottomSheet.displayName = "BottomSheet"

const BottomSheetTrigger = DrawerTrigger

export { BottomSheet, BottomSheetTrigger }
