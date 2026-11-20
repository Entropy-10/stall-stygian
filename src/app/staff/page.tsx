import { Suspense } from "react"

import { requireStaff } from "@/lib/auth.server"

async function StaffOverview() {
  await requireStaff()

  return null
}

export default function StaffPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h2 className="text-xl font-bold tracking-tight">Overview</h2>
      <Suspense>
        <StaffOverview />
      </Suspense>
    </div>
  )
}
