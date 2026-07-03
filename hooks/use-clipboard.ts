import { useState, useCallback, useRef, useEffect } from "react"

export function useClipboard({ timeout = 2000 } = {}) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setError(null)
        timeoutRef.current = setTimeout(() => setCopied(false), timeout)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to copy"))
      }
    },
    [timeout],
  )

  return { copy, copied, error }
}
