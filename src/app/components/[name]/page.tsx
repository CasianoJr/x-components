import fs from "fs"
import path from "path"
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

  const sourcePath = path.join(process.cwd(), "components/ui", `${component.id}.tsx`)
  let sourceCode: string | undefined
  try {
    sourceCode = fs.readFileSync(sourcePath, "utf-8")
  } catch {}

  return <ComponentDoc id={name} sourceCode={sourceCode} />
}
