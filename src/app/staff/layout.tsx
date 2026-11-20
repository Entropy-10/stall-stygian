import { StaffHeader } from "@/features/staff/staff-header"

export default function StaffLayout({ children }: LayoutProps<"/staff">) {
  return (
    <main className="mx-auto flex w-full max-w-284 flex-col gap-8 px-4 py-10">
      <StaffHeader />
      {children}
    </main>
  )
}
