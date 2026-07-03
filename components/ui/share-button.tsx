"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Share2, Link, Twitter, Facebook, Linkedin, Check } from "lucide-react"

type Platform = "copy" | "twitter" | "facebook" | "linkedin"

interface ShareButtonProps {
  url?: string
  title: string
  onShare?: () => void
  platforms?: Platform[]
  variant?: "icon" | "button"
  className?: string
}

const platformConfig: Record<Platform, { label: string; icon: React.ElementType }> = {
  copy: { label: "Copy Link", icon: Link },
  twitter: { label: "Twitter", icon: Twitter },
  facebook: { label: "Facebook", icon: Facebook },
  linkedin: { label: "LinkedIn", icon: Linkedin },
}

const ShareButton = React.forwardRef<HTMLButtonElement, ShareButtonProps>(
  (
    {
      url,
      title,
      onShare,
      platforms = ["copy", "twitter", "facebook", "linkedin"],
      variant = "icon",
      className,
    },
    ref,
  ) => {
    const [copied, setCopied] = React.useState(false)
    const shareUrl = url ?? (typeof window !== "undefined" ? window.location.href : "")

    const handleCopy = async () => {
      try {
        await navigator.clipboard.writeText(shareUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {
        // fallback
      }
    }

    const handlePlatform = (platform: Platform) => {
      onShare?.()
      const encodedUrl = encodeURIComponent(shareUrl)
      const encodedTitle = encodeURIComponent(title)
      switch (platform) {
        case "copy":
          handleCopy()
          break
        case "twitter":
          window.open(
            `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
            "_blank",
            "noopener",
          )
          break
        case "facebook":
          window.open(
            `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
            "_blank",
            "noopener",
          )
          break
        case "linkedin":
          window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
            "_blank",
            "noopener",
          )
          break
      }
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={ref}
            variant={variant === "icon" ? "ghost" : "default"}
            size={variant === "icon" ? "icon" : "sm"}
            className={cn(variant === "icon" ? "h-9 w-9" : "gap-1", className)}
          >
            <Share2 className="h-4 w-4" />
            {variant === "button" && <span>Share</span>}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {platforms.map((platform) => {
            const config = platformConfig[platform]
            const Icon = config.icon
            return (
              <DropdownMenuItem key={platform} onClick={() => handlePlatform(platform)}>
                {platform === "copy" && copied ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Icon className="h-4 w-4" />
                )}
                {copied && platform === "copy" ? "Copied!" : config.label}
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
)
ShareButton.displayName = "ShareButton"

export { ShareButton }
export type { ShareButtonProps, Platform }
