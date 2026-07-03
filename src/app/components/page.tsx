import { Suspense } from "react"
import { componentsPageMetadata } from "@/docs/seo"
import { ComponentsListPage } from "@/docs/components-list"

export const metadata = componentsPageMetadata()

export default function Page() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <ComponentsListPage />
    </Suspense>
  )
}
