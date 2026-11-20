import { Suspense } from "react"

import { Badge } from "@/components/ui/badge"
import { getCurrentUser, isStaff } from "@/lib/auth.server"
import { parseRoles } from "@/utils/roles"

import { StaffTabs } from "./staff-tabs"

async function StaffRoles() {
  const [user, staff] = await Promise.all([getCurrentUser(), isStaff()])
  if (!staff) return null

  return parseRoles(user?.role).map((role) => (
    <Badge key={role} className="capitalize">
      {role}
    </Badge>
  ))
}

async function StaffNavigation() {
  if (!(await isStaff())) return null

  return <StaffTabs />
}

export function StaffHeader() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold tracking-tight">Staff</h1>
        <Suspense>
          <StaffRoles />
        </Suspense>
      </div>
      <Suspense>
        <StaffNavigation />
      </Suspense>
    </div>
  )
}
