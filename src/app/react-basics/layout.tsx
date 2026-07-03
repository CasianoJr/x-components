import { ReactBasicsSidebar } from "@/docs/react-basics-sidebar"

export default function ReactBasicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <div className="hidden w-64 shrink-0 lg:block">
        <ReactBasicsSidebar />
      </div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
