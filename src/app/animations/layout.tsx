import { AnimationsSidebar } from "@/docs/animations-sidebar"
import { SidebarShell } from "@/docs/sidebar-shell"

export default function AnimationsLayout({ children }: { children: React.ReactNode }) {
  return <SidebarShell sidebar={<AnimationsSidebar />}>{children}</SidebarShell>
}
