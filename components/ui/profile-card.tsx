"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageCircle, UserPlus, UserMinus } from "lucide-react"

interface ProfileCardProps {
  name: string
  username: string
  avatar: string
  bio: string
  followers: number
  following: number
  posts: number
  isFollowing: boolean
  onFollow: () => void
  onMessage: () => void
  className?: string
}

const ProfileCard = React.forwardRef<HTMLDivElement, ProfileCardProps>(
  (
    {
      name,
      username,
      avatar,
      bio,
      followers,
      following,
      posts,
      isFollowing,
      onFollow,
      onMessage,
      className,
    },
    ref,
  ) => {
    return (
      <Card ref={ref} className={cn("overflow-hidden", className)}>
        <div className="h-20 bg-gradient-to-r from-primary/20 to-primary/10" />
        <CardContent className="relative px-4 pb-4 pt-0">
          <Avatar className="-mt-10 h-16 w-16 border-4 border-background">
            <AvatarImage src={avatar} alt={name} />
            <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="mt-2">
            <h3 className="text-base font-semibold">{name}</h3>
            <p className="text-sm text-muted-foreground">@{username}</p>
            <p className="mt-1 text-sm text-muted-foreground">{bio}</p>
          </div>
          <div className="mt-3 flex gap-4 text-center text-sm">
            <div>
              <p className="font-semibold">{posts}</p>
              <p className="text-xs text-muted-foreground">Posts</p>
            </div>
            <div>
              <p className="font-semibold">{followers}</p>
              <p className="text-xs text-muted-foreground">Followers</p>
            </div>
            <div>
              <p className="font-semibold">{following}</p>
              <p className="text-xs text-muted-foreground">Following</p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button
              size="sm"
              variant={isFollowing ? "outline" : "default"}
              className="flex-1 gap-1"
              onClick={onFollow}
            >
              {isFollowing ? (
                <>
                  <UserMinus className="h-4 w-4" /> Following
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" /> Follow
                </>
              )}
            </Button>
            <Button size="sm" variant="outline" className="flex-1 gap-1" onClick={onMessage}>
              <MessageCircle className="h-4 w-4" /> Message
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  },
)
ProfileCard.displayName = "ProfileCard"

export { ProfileCard }
export type { ProfileCardProps }
