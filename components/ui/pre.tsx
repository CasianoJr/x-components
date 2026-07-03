"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Check, Copy } from "lucide-react"
import { useClipboard } from "@/hooks/use-clipboard"

interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  showCopy?: boolean
}

const Pre = React.forwardRef<HTMLPreElement, PreProps>(
  ({ className, children, showCopy = true, ...props }, ref) => {
    const { copied, copy } = useClipboard()

    const codeText = React.useMemo(() => {
      if (typeof children === "string") return children
      return ""
    }, [children])

    return (
      <div className="relative">
        <pre
          ref={ref}
          className={cn(
            "overflow-x-auto rounded-lg border border-border bg-muted p-4 font-mono text-sm",
            className,
          )}
          {...props}
        >
          {children}
        </pre>
        {showCopy && (
          <button
            onClick={() => copy(codeText)}
            className="absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label={copied ? "Copied" : "Copy code"}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
        )}
      </div>
    )
  },
)
Pre.displayName = "Pre"

export { Pre }
