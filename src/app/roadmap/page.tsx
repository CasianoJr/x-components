import { roadmapPageMetadata } from "@/docs/seo"
import { RoadmapPage } from "@/docs/roadmap/roadmap"

export const metadata = roadmapPageMetadata()

export default function Page() {
  return <RoadmapPage />
}
