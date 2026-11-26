import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"

export async function getPlayerBox(playerId: string) {
  "use cache"
  cacheLife("max")
  cacheTag(`box-${playerId}`, "teams")

  const player = await db.query.players.findFirst({
    where: { id: playerId },
    columns: { id: true, genshinUsername: true },
    with: {
      team: { columns: { name: true } },
      characters: {
        columns: { characterId: true, constellation: true, level: true }
      }
    }
  })

  return player ?? null
}

export type PlayerBox = NonNullable<Awaited<ReturnType<typeof getPlayerBox>>>
export type OwnedCharacter = PlayerBox["characters"][number]
