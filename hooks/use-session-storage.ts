import { useState, useCallback } from "react"

export function useSessionStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.sessionStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value
        try {
          window.sessionStorage.setItem(key, JSON.stringify(nextValue))
        } catch {
          // quota exceeded or private browsing
        }
        return nextValue
      })
    },
    [key],
  )

  const remove = useCallback(() => {
    try {
      window.sessionStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch {
      // noop
    }
  }, [key, initialValue])

  return { value: storedValue, setValue, remove }
}
