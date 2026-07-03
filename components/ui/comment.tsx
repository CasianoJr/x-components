"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle } from "lucide-react"

interface CommentProps {
  author: string
  avatar: string
  content: string
  timestamp: string
  likes: number
  liked: boolean
  onLike: () => void
  onReply: () => void
  replies?: CommentProps[]
  className?: string
}

const Comment = React.forwardRef<HTMLDivElement, CommentProps>(
  (
    { author, avatar, content, timestamp, likes, liked, onLike, onReply, replies, className },
    ref,
  ) => {
    return (
      <div ref={ref} className={cn("space-y-3", className)}>
        <div className="flex gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={avatar} alt={author} />
            <AvatarFallback>{author.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">{author}</span>
              <span className="text-xs text-muted-foreground">{timestamp}</span>
            </div>
            <p className="text-sm text-muted-foreground">{content}</p>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="h-auto gap-1 p-0 text-xs text-muted-foreground hover:text-foreground"
                onClick={onLike}
              >
                <Heart className={cn("h-3.5 w-3.5", liked && "fill-red-500 text-red-500")} />
                {likes > 0 && likes}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto gap-1 p-0 text-xs text-muted-foreground hover:text-foreground"
                onClick={onReply}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Reply
              </Button>
            </div>
          </div>
        </div>
        {replies && replies.length > 0 && (
          <div className="ml-11 space-y-3 border-l pl-4">
            {replies.map((reply, i) => (
              <Comment key={i} {...reply} />
            ))}
          </div>
        )}
      </div>
    )
  },
)
Comment.displayName = "Comment"

export { Comment }
export type { CommentProps }
