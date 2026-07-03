import { useEffect, useState } from "react"

export function useKeyPress(targetKey: string): boolean {
  const [keyPressed, setKeyPressed] = useState(false)

  useEffect(() => {
    const onDown = ({ key }: KeyboardEvent) => {
      if (key === targetKey) setKeyPressed(true)
    }
    const onUp = ({ key }: KeyboardEvent) => {
      if (key === targetKey) setKeyPressed(false)
    }

    window.addEventListener("keydown", onDown)
    window.addEventListener("keyup", onUp)

    return () => {
      window.removeEventListener("keydown", onDown)
      window.removeEventListener("keyup", onUp)
    }
  }, [targetKey])

  return keyPressed
}

export function useKeyPressEvent(
  key: string,
  onKeyDown?: (event: KeyboardEvent) => void,
  onKeyUp?: (event: KeyboardEvent) => void,
) {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === key) {
        if (event.type === "keydown" && onKeyDown) onKeyDown(event)
        if (event.type === "keyup" && onKeyUp) onKeyUp(event)
      }
    }

    window.addEventListener("keydown", handler)
    window.addEventListener("keyup", handler)

    return () => {
      window.removeEventListener("keydown", handler)
      window.removeEventListener("keyup", handler)
    }
  }, [key, onKeyDown, onKeyUp])
}
