import { homeMetadata } from "@/docs/seo"
import { HomePage } from "@/docs/home"

export const metadata = homeMetadata()

export default function Page() {
  return <HomePage />
}
