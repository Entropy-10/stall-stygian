import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"

export async function getMatches() {
  "use cache"
  cacheLife("max")
  cacheTag("matches", "teams")

  return await db.query.matches.findMany({
    orderBy: { startsAt: "asc" },
    with: {
      team1: { columns: { name: true } },
      team2: { columns: { name: true } },
      referee: { columns: { name: true } }
    }
  })
}

export type MatchListItem = Awaited<ReturnType<typeof getMatches>>[number]
