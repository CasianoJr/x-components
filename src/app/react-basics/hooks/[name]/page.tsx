import { getReactDocById } from "@/docs/react-basics/react-data"
import { reactBasicsDocMetadata } from "@/docs/seo"
import { ReactHookDoc } from "@/docs/react-basics/hook-doc"

interface Props {
  params: Promise<{ name: string }>
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params
  const entry = getReactDocById(name)
  if (!entry) return {}
  return reactBasicsDocMetadata(entry.id, entry.name)
}

export default async function Page({ params }: Props) {
  const { name } = await params
  return <ReactHookDoc id={name} />
}
