import { CustomHooksSidebar } from "@/docs/custom-hooks-sidebar"

export default function CustomHooksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-3.5rem)]">
      <div className="hidden w-64 shrink-0 lg:block">
        <CustomHooksSidebar />
      </div>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
