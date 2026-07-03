import { notFound } from "next/navigation"
import { componentMetadata } from "@/docs/seo"
import { getComponentById } from "@/lib/component-data"
import { ComponentDoc } from "@/docs/component-doc"

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const component = getComponentById(name)
  if (!component) return {}
  return componentMetadata(component.id, component.name)
}

export default async function Page({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const component = getComponentById(name)
  if (!component) notFound()
  return <ComponentDoc id={name} />
}
