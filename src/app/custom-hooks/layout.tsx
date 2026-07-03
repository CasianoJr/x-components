import { CustomHooksSidebar } from "@/docs/custom-hooks-sidebar"
import { SidebarShell } from "@/docs/sidebar-shell"

export default function CustomHooksLayout({ children }: { children: React.ReactNode }) {
  return <SidebarShell sidebar={<CustomHooksSidebar />}>{children}</SidebarShell>
}
