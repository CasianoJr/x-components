import { ReactBasicsSidebar } from "@/docs/react-basics-sidebar"
import { SidebarShell } from "@/docs/sidebar-shell"

export default function ReactBasicsLayout({ children }: { children: React.ReactNode }) {
  return <SidebarShell sidebar={<ReactBasicsSidebar />}>{children}</SidebarShell>
}
