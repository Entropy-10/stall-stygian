import type { Character, Weapon } from "genshin-db"

import type { Element, WeaponType } from "@/db/schema"

export const ELEMENT_TYPE_MAP: Record<Character["elementType"], Element> = {
  ELEMENT_ANEMO: "anemo",
  ELEMENT_DENDRO: "dendro",
  ELEMENT_GEO: "geo",
  ELEMENT_ELECTRO: "electro",
  ELEMENT_CRYO: "cryo",
  ELEMENT_PYRO: "pyro",
  ELEMENT_HYDRO: "hydro",
  ELEMENT_NONE: "none"
}

export const WEAPON_TYPE_MAP: Record<Weapon["weaponType"], WeaponType> = {
  WEAPON_BOW: "bow",
  WEAPON_CATALYST: "catalyst",
  WEAPON_CLAYMORE: "claymore",
  WEAPON_POLE: "polearm",
  WEAPON_SWORD_ONE_HAND: "sword"
}
