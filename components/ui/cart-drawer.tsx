"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer"
import { QuantitySelector } from "@/components/ui/quantity-selector"
import { Button } from "@/components/ui/button"
import { X, ShoppingCart } from "lucide-react"

interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
  image?: string
}

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onUpdateQuantity: (id: string, qty: number) => void
  onRemove: (id: string) => void
  checkoutUrl: string
  className?: string
}

const CartDrawer = React.forwardRef<HTMLDivElement, CartDrawerProps>(
  ({ open, onClose, items, onUpdateQuantity, onRemove, checkoutUrl, className }, ref) => {
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    return (
      <Drawer open={open} onClose={onClose}>
        <DrawerContent ref={ref} className={cn("flex flex-col", className)}>
          <DrawerHeader>
            <DrawerTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Cart ({items.length})
            </DrawerTitle>
          </DrawerHeader>
          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    {item.image && (
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between">
                        <p className="text-sm font-medium">{item.title}</p>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="text-muted-foreground hover:text-foreground"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <QuantitySelector
                          value={item.quantity}
                          min={1}
                          max={99}
                          onChange={(q) => onUpdateQuantity(item.id, q)}
                        />
                        <span className="text-sm font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <DrawerFooter>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total</span>
              <span className="text-lg font-bold">${total.toFixed(2)}</span>
            </div>
            <Button className="w-full" disabled={items.length === 0} asChild>
              <a href={checkoutUrl}>Checkout</a>
            </Button>
            <DrawerClose asChild>
              <Button variant="outline" className="w-full">
                Continue Shopping
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
  },
)
CartDrawer.displayName = "CartDrawer"

export { CartDrawer }
export type { CartItem, CartDrawerProps }
