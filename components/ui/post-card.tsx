"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share2 } from "lucide-react"

interface PostCardProps {
  author: string
  authorAvatar: string
  timestamp: string
  content: string
  image?: string
  likes: number
  liked: boolean
  comments: number
  shares: number
  onLike: () => void
  onComment: () => void
  onShare: () => void
  className?: string
}

const PostCard = React.forwardRef<HTMLDivElement, PostCardProps>(
  (
    {
      author,
      authorAvatar,
      timestamp,
      content,
      image,
      likes,
      liked,
      comments,
      shares,
      onLike,
      onComment,
      onShare,
      className,
    },
    ref,
  ) => {
    return (
      <Card ref={ref} className={cn("overflow-hidden", className)}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={authorAvatar} alt={author} />
              <AvatarFallback>{author.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">{author}</p>
              <p className="text-xs text-muted-foreground">{timestamp}</p>
            </div>
          </div>
          <p className="mt-3 text-sm">{content}</p>
          {image && (
            <div className="mt-3 overflow-hidden rounded-md bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="Post" className="h-auto w-full object-cover" />
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t px-4 py-2">
          <div className="flex w-full items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-xs text-muted-foreground"
              onClick={onLike}
            >
              <Heart className={cn("h-4 w-4", liked && "fill-red-500 text-red-500")} />
              {likes}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-xs text-muted-foreground"
              onClick={onComment}
            >
              <MessageCircle className="h-4 w-4" />
              {comments}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1 text-xs text-muted-foreground"
              onClick={onShare}
            >
              <Share2 className="h-4 w-4" />
              {shares}
            </Button>
          </div>
        </CardFooter>
      </Card>
    )
  },
)
PostCard.displayName = "PostCard"

export { PostCard }
export type { PostCardProps }
