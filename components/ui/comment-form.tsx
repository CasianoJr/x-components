"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

interface CommentFormProps {
  onSubmit: (text: string) => void
  placeholder?: string
  submitLabel?: string
  avatar?: string
  disabled?: boolean
  className?: string
}

const CommentForm = React.forwardRef<HTMLDivElement, CommentFormProps>(
  (
    {
      onSubmit,
      placeholder = "Write a comment...",
      submitLabel = "Post",
      avatar = "",
      disabled = false,
      className,
    },
    ref,
  ) => {
    const [text, setText] = React.useState("")

    const handleSubmit = () => {
      if (!text.trim()) return
      onSubmit(text.trim())
      setText("")
    }

    return (
      <div ref={ref} className={cn("flex gap-3", className)}>
        {avatar && (
          <Avatar className="h-8 w-8 shrink-0">
            <AvatarImage src={avatar} alt="avatar" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        )}
        <div className="flex flex-1 flex-col gap-2">
          <Textarea
            placeholder={placeholder}
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={disabled}
            className="min-h-[60px] resize-none"
          />
          <div className="flex justify-end">
            <Button
              size="sm"
              disabled={disabled || !text.trim()}
              onClick={handleSubmit}
              className="gap-1"
            >
              <Send className="h-3.5 w-3.5" />
              {submitLabel}
            </Button>
          </div>
        </div>
      </div>
    )
  },
)
CommentForm.displayName = "CommentForm"

export { CommentForm }
export type { CommentFormProps }
