import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  price: number
  originalPrice?: number
  image?: string
  rating?: number
  badge?: string
  onAddToCart?: () => void
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  (
    { title, price, originalPrice, image, rating, badge, onAddToCart, className, ...props },
    ref,
  ) => {
    return (
      <Card ref={ref} className={cn("overflow-hidden", className)} {...props}>
        <div className="relative aspect-square bg-muted">
          {image ? (
            <img src={image} alt={title} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
          {badge && <Badge className="absolute left-2 top-2">{badge}</Badge>}
        </div>
        <CardContent className="p-4">
          <h3 className="text-sm font-medium line-clamp-2">{title}</h3>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-bold">${price.toFixed(2)}</span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {rating !== undefined && (
            <div className="mt-1 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className={i < Math.round(rating) ? "text-amber-400" : "text-muted"}
                  width={12}
                  height={12}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-1 text-xs text-muted-foreground">{rating.toFixed(1)}</span>
            </div>
          )}
          {onAddToCart && (
            <button
              onClick={onAddToCart}
              className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Add to Cart
            </button>
          )}
        </CardContent>
      </Card>
    )
  },
)
ProductCard.displayName = "ProductCard"

export { ProductCard }
