import * as v from "valibot"

import { roles } from "@/lib/permissions"

const RoleSchema = v.array(
  v.picklist(Object.keys(roles) as (keyof typeof roles)[])
)

export type Role = v.InferOutput<typeof RoleSchema>[0]

// not the best way to do this since it silently just returns an empty array on failure
export function parseRoles(role: string | null | undefined) {
  const splitRoles = role?.split(",").filter(Boolean) ?? []
  const parsed = v.safeParse(RoleSchema, splitRoles)
  return parsed.success ? parsed.output : []
}
