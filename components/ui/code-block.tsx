"use client"

import { useState, useCallback } from "react"
import { Check, Copy } from "lucide-react"

interface CodeBlockProps {
  code: string
  language?: string
}

const CodeBlock = ({ code, language }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }, [code])

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-800 bg-[#1e1e2e]">
      <button
        onClick={handleCopy}
        className="absolute right-2 top-2 z-10 flex size-7 items-center justify-center rounded-md opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white/10"
        title="Copy code"
      >
        {copied ? (
          <Check className="size-3.5 text-green-400" />
        ) : (
          <Copy className="size-3.5 text-gray-400" />
        )}
      </button>
      {language && (
        <div className="absolute left-3 top-2 text-[10px] font-medium uppercase text-gray-500">
          {language}
        </div>
      )}
      <pre className="overflow-x-auto p-4 pt-8 text-sm text-gray-100">
        <code>{code}</code>
      </pre>
    </div>
  )
}
CodeBlock.displayName = "CodeBlock"

export { CodeBlock }
