export const MAX_CONSTELLATION = 6
export const MAX_REFINEMENT = 5

export const CHARACTER_COSTS_LENGTH = MAX_CONSTELLATION + 1
export const WEAPON_COSTS_LENGTH = MAX_REFINEMENT

export const CHARACTER_LEVELS = [90, 95, 100] as const
export type CharacterLevel = (typeof CHARACTER_LEVELS)[number]
export const DEFAULT_CHARACTER_LEVEL: CharacterLevel = 90

export const ELEMENTS = [
  "pyro",
  "hydro",
  "anemo",
  "electro",
  "dendro",
  "cryo",
  "geo"
] as const
export type GenshinElement = (typeof ELEMENTS)[number]
