import { useState, useEffect } from "react"

type OS = "macOS" | "Windows" | "Linux" | "iOS" | "Android" | "unknown"

export function useOS(): OS {
  const [os, setOS] = useState<OS>("unknown")

  useEffect(() => {
    const userAgent = navigator.userAgent

    if (/Mac/i.test(userAgent)) setOS("macOS")
    else if (/Win/i.test(userAgent)) setOS("Windows")
    else if (/Linux/i.test(userAgent) && !/Android/i.test(userAgent)) setOS("Linux")
    else if (/iPhone|iPad|iPod/i.test(userAgent)) setOS("iOS")
    else if (/Android/i.test(userAgent)) setOS("Android")
    else setOS("unknown")
  }, [])

  return os
}
