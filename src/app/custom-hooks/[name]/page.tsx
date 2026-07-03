import { getCustomHookById } from "@/docs/custom-hooks/hooks-data"
import { customHooksDocMetadata } from "@/docs/seo"
import { CustomHookDoc } from "@/docs/custom-hooks/hook-detail"

interface Props {
  params: Promise<{ name: string }>
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params
  const entry = getCustomHookById(name)
  if (!entry) return {}
  return customHooksDocMetadata(entry.id, entry.name)
}

export default async function Page({ params }: Props) {
  const { name } = await params
  return <CustomHookDoc id={name} />
}
