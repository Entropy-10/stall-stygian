import "server-only"

import { cacheLife, cacheTag } from "next/cache"
import { notFound } from "next/navigation"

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

export type MatchList = Awaited<ReturnType<typeof getMatches>>

// update cache life time
export async function getMatch(matchId: string) {
  "use cache"
  cacheLife("seconds")
  cacheTag(`match:${matchId}`)

  const match = await db.query.matches.findFirst({
    where: { id: matchId },
    with: {
      referee: true,
      team1: { with: { captain: true, players: true } },
      team2: { with: { captain: true, players: true } }
    }
  })

  if (!match) notFound()

  return match
}
