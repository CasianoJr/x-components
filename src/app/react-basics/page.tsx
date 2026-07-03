import { Suspense } from "react"
import { reactBasicsPageMetadata } from "@/docs/seo"
import { ReactBasicsPage } from "@/docs/react-basics"

export const metadata = reactBasicsPageMetadata()

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <ReactBasicsPage />
    </Suspense>
  )
}
