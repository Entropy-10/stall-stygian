import type { playerCharacters, playerWeapons } from "@/db/schema"
import {
  CHARACTER_LEVELS,
  MAX_CONSTELLATION,
  MAX_REFINEMENT
} from "@/lib/genshin"

function pick(seed: number, max: number) {
  const x = Math.sin(seed) * 10_000
  return Math.floor((x - Math.floor(x)) * max)
}

export function buildBoxRows(
  playerIds: string[],
  characterIds: string[],
  weaponIds: string[]
) {
  const characterRows: (typeof playerCharacters.$inferInsert)[] = []
  const weaponRows: (typeof playerWeapons.$inferInsert)[] = []

  for (const [p, playerId] of playerIds.entries()) {
    for (const [c, characterId] of characterIds.entries()) {
      const seed = (p + 1) * 1000 + c
      if (pick(seed, 10) >= 6) continue

      characterRows.push({
        playerId,
        characterId,
        constellation: pick(seed + 0.1, MAX_CONSTELLATION + 1),
        level: CHARACTER_LEVELS[pick(seed + 0.2, CHARACTER_LEVELS.length)]
      })
    }

    for (const [w, weaponId] of weaponIds.entries()) {
      const seed = (p + 1) * 5000 + w
      if (pick(seed, 10) >= 4) continue

      weaponRows.push({
        playerId,
        weaponId,
        refinement: pick(seed + 0.1, MAX_REFINEMENT) + 1
      })
    }
  }

  return { characterRows, weaponRows }
}
