import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"
import type { SessionUser } from "@/lib/auth"

export type Staff = Pick<SessionUser, "id" | "name" | "image" | "role">

// will increase cache life once I set up a way with better auth to
// invalidate the cache on changes to users
export async function getStaff(): Promise<Staff[]> {
  "use cache"
  cacheLife("seconds")
  cacheTag("users")

  return await db.query.users.findMany({
    where: {
      OR: [{ role: { like: "%admin%" } }, { role: { like: "%referee%" } }]
    },
    orderBy: { name: "asc" },
    columns: {
      id: true,
      name: true,
      image: true,
      role: true
    }
  })
}
