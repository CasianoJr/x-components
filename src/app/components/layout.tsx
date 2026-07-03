import { Sidebar } from "@/docs/sidebar"

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <div className="hidden w-64 shrink-0 lg:block">
        <Sidebar />
      </div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
