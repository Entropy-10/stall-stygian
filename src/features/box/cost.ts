import type { Character, Settings } from "@/db/schema"
import { CHARACTER_LEVELS } from "@/lib/genshin"
import type { CharacterLevel } from "@/lib/genshin"

export type LevelCostSettings = Pick<
  Settings,
  "levelCostThreshold" | "lowCostLevelBonuses" | "highCostLevelBonuses"
>

export function getCharacterCost(
  character: Pick<Character, "draftable" | "costs">,
  constellation: number,
  level: CharacterLevel,
  levelCosts: LevelCostSettings
) {
  if (!character.draftable) return null

  const cost = character.costs[constellation]
  const bonuses =
    cost >= levelCosts.levelCostThreshold
      ? levelCosts.highCostLevelBonuses
      : levelCosts.lowCostLevelBonuses

  return cost + (bonuses[CHARACTER_LEVELS.indexOf(level)] ?? 0)
}
