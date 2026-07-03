import fs from "fs"
import path from "path"
import { AccordionClientPage } from "./accordion-client"

export default function AccordionPage() {
  const sourceCode = fs.readFileSync(
    path.join(process.cwd(), "components/ui/accordion.tsx"),
    "utf-8",
  )
  return <AccordionClientPage sourceCode={sourceCode} />
}
