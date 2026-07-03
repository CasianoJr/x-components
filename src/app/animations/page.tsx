import { Suspense } from "react"
import { animationsPageMetadata } from "@/docs/seo"
import { AnimationsPage } from "@/docs/animations"

export const metadata = animationsPageMetadata()

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <AnimationsPage />
    </Suspense>
  )
}
