import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"

export async function getTeams() {
  "use cache"
  cacheLife("max")
  cacheTag("teams")

  return await db.query.teams.findMany({
    where: { approved: true },
    orderBy: { name: "asc" }
  })
}
