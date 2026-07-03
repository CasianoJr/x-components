import { useRef, useCallback } from "react"

interface UseInfiniteScrollOptions {
  onLoadMore: () => void
  hasMore: boolean
  threshold?: number
  enabled?: boolean
}

export function useInfiniteScroll({
  onLoadMore,
  hasMore,
  threshold = 200,
  enabled = true,
}: UseInfiniteScrollOptions) {
  const observerRef = useRef<IntersectionObserver | null>(null)

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }

      if (!enabled || !hasMore || !node) return

      observerRef.current = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && hasMore) {
            onLoadMore()
          }
        },
        { rootMargin: `${threshold}px` },
      )

      observerRef.current.observe(node)
    },
    [onLoadMore, hasMore, threshold, enabled],
  )

  return { sentinelRef }
}
