import * as React from "react"
import { cn } from "@/lib/utils"
import { ProductCard } from "@/components/ui/product-card"

interface ProductGridProduct {
  id: string
  title: string
  price: number
  originalPrice?: number
  image?: string
  rating?: number
  badge?: string
}

interface ProductGridProps {
  products: ProductGridProduct[]
  columns?: number
  onAddToCart?: (product: ProductGridProduct) => void
  className?: string
}

const ProductGrid = React.forwardRef<HTMLDivElement, ProductGridProps>(
  ({ products, columns = 3, onAddToCart, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid gap-6",
          {
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3": columns === 3,
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4": columns === 4,
            "grid-cols-1 sm:grid-cols-2": columns === 2,
            "grid-cols-1": columns === 1,
          },
          className,
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            originalPrice={product.originalPrice}
            image={product.image}
            rating={product.rating}
            badge={product.badge}
            onAddToCart={() => onAddToCart?.(product)}
          />
        ))}
      </div>
    )
  },
)
ProductGrid.displayName = "ProductGrid"

export { ProductGrid }
export type { ProductGridProduct, ProductGridProps }
