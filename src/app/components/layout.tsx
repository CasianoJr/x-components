import { Sidebar } from "@/docs/sidebar"
import { SidebarShell } from "@/docs/sidebar-shell"

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return <SidebarShell sidebar={<Sidebar />}>{children}</SidebarShell>
}
