import { Suspense } from "react"
import { customHooksPageMetadata } from "@/docs/seo"
import { CustomHooksPage } from "@/docs/custom-hooks"

export const metadata = customHooksPageMetadata()

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <CustomHooksPage />
    </Suspense>
  )
}
