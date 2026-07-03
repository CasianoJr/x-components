import * as React from "react"
import { cn } from "@/lib/utils"
import { StarRating } from "@/components/ui/star-rating"

interface ReviewCardProps extends React.HTMLAttributes<HTMLDivElement> {
  author: string
  avatar?: string
  rating: number
  date?: string
  content: string
}

const ReviewCard = React.forwardRef<HTMLDivElement, ReviewCardProps>(
  ({ author, avatar, rating, date, content, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("rounded-lg border border-border bg-card p-4", className)}
        {...props}
      >
        <div className="flex items-center gap-3">
          {avatar ? (
            <img src={avatar} alt={author} className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
              {author[0]}
            </div>
          )}
          <div className="flex-1">
            <p className="text-sm font-medium">{author}</p>
            {date && <p className="text-xs text-muted-foreground">{date}</p>}
          </div>
          <StarRating value={rating} size="sm" />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{content}</p>
      </div>
    )
  },
)
ReviewCard.displayName = "ReviewCard"

export { ReviewCard }
