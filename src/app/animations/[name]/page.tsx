import { getAnimationById } from "@/docs/animations/animations-data"
import { animationDocMetadata } from "@/docs/seo"
import { EffectDoc } from "@/docs/animations/effect-detail"

interface Props {
  params: Promise<{ name: string }>
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params
  const entry = getAnimationById(name)
  if (!entry) return {}
  return animationDocMetadata(entry.id, entry.name)
}

export default async function Page({ params }: Props) {
  const { name } = await params
  return <EffectDoc id={name} />
}
