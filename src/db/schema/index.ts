import { sql } from "drizzle-orm"
import * as d from "drizzle-orm/pg-core"
import { createSelectSchema } from "drizzle-orm/valibot"
import * as v from "valibot"

import {
  CHARACTER_COSTS_LENGTH,
  CHARACTER_LEVELS,
  DEFAULT_CHARACTER_LEVEL,
  MAX_CONSTELLATION,
  MAX_REFINEMENT,
  WEAPON_COSTS_LENGTH
} from "@/lib/genshin"
import type { CharacterLevel } from "@/lib/genshin"

import { users } from "./auth"
import { id, timestamps } from "./helpers"

export * from "./auth"

export const elementEnum = d.pgEnum("element", [
  "pyro",
  "hydro",
  "cryo",
  "electro",
  "geo",
  "anemo",
  "dendro",
  "none"
])
export const ElementSchema = v.picklist(elementEnum.enumValues)
export type Element = v.InferOutput<typeof ElementSchema>

export const characters = d.snakeCase.table(
  "characters",
  {
    id,
    name: d.text().notNull(),
    slug: d.text().notNull().unique(),
    element: elementEnum().notNull(),
    rarity: d.smallint().notNull(),
    costs: d.real().array().notNull(),
    draftable: d.boolean().notNull(),
    ...timestamps
  },
  (t) => [
    d.check(
      "characters_costs_len",
      sql`cardinality(${t.costs}) = ${sql.raw(String(CHARACTER_COSTS_LENGTH))}`
    )
  ]
)
export const CharacterSchema = createSelectSchema(characters)
export type Character = typeof characters.$inferSelect

export const weaponTypeEnum = d.pgEnum("weapon_type", [
  "sword",
  "bow",
  "claymore",
  "polearm",
  "catalyst"
])
export const WeaponTypeSchema = v.picklist(weaponTypeEnum.enumValues)
export type WeaponType = v.InferOutput<typeof WeaponTypeSchema>

export const weapons = d.snakeCase.table(
  "weapons",
  {
    id,
    name: d.text().notNull(),
    slug: d.text().notNull().unique(),
    type: weaponTypeEnum().notNull(),
    rarity: d.smallint().notNull(),
    costs: d.real().array().notNull(),
    ...timestamps
  },
  (t) => [
    d.check(
      "weapons_costs_len",
      sql`cardinality(${t.costs}) = ${sql.raw(String(WEAPON_COSTS_LENGTH))}`
    )
  ]
)
export const WeaponSchema = createSelectSchema(weapons)
export type Weapon = typeof weapons.$inferSelect

export const teams = d.snakeCase.table("teams", {
  id,
  name: d.text().notNull().unique(),
  captainUserId: d
    .text()
    .notNull()
    .references(() => users.id),
  approved: d.boolean().notNull().default(false),
  ...timestamps
})
export const TeamSchema = createSelectSchema(teams)
export type Team = typeof teams.$inferSelect

export const players = d.snakeCase.table(
  "players",
  {
    id,
    teamId: d
      .text()
      .notNull()
      .references(() => teams.id, { onDelete: "cascade" }),
    userId: d
      .text()
      .notNull()
      .unique()
      .references(() => users.id),
    genshinUid: d.text().notNull(),
    genshinUsername: d.text().notNull()
  },
  (t) => [d.index("players_team_idx").on(t.teamId)]
)
export const PlayerSchema = createSelectSchema(players)
export type Player = typeof players.$inferSelect

export const playerCharacters = d.snakeCase.table(
  "player_characters",
  {
    playerId: d
      .text()
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    characterId: d
      .text()
      .notNull()
      .references(() => characters.id),
    constellation: d.smallint().notNull(),
    level: d
      .smallint()
      .$type<CharacterLevel>()
      .notNull()
      .default(DEFAULT_CHARACTER_LEVEL)
  },
  (t) => [
    d.primaryKey({ columns: [t.playerId, t.characterId] }),
    d.check(
      "player_characters_cons",
      sql`${t.constellation} between 0 and ${sql.raw(String(MAX_CONSTELLATION))}`
    ),
    d.check(
      "player_characters_level",
      sql`${t.level} in (${sql.raw(CHARACTER_LEVELS.join(", "))})`
    )
  ]
)

export const playerWeapons = d.snakeCase.table(
  "player_weapons",
  {
    playerId: d
      .text()
      .notNull()
      .references(() => players.id, { onDelete: "cascade" }),
    weaponId: d
      .text()
      .notNull()
      .references(() => weapons.id),
    refinement: d.smallint().notNull()
  },
  (t) => [
    d.primaryKey({ columns: [t.playerId, t.weaponId] }),
    d.check(
      "player_weapons_ref",
      sql`${t.refinement} between 1 and ${sql.raw(String(MAX_REFINEMENT))}`
    )
  ]
)

export const settings = d.snakeCase.table(
  "settings",
  {
    id,
    levelCostThreshold: d.real().notNull().default(2),
    lowCostLevelBonuses: d.real().array().notNull().default([0, 0, 0]),
    highCostLevelBonuses: d.real().array().notNull().default([0, 0, 0.5]),
    ...timestamps
  },
  (t) => [
    d.check(
      "settings_low_cost_level_bonuses_len",
      sql`cardinality(${t.lowCostLevelBonuses}) = ${sql.raw(String(CHARACTER_LEVELS.length))}`
    ),
    d.check(
      "settings_high_cost_level_bonuses_len",
      sql`cardinality(${t.highCostLevelBonuses}) = ${sql.raw(String(CHARACTER_LEVELS.length))}`
    )
  ]
)
export const SettingsSchema = createSelectSchema(settings)
export type Settings = typeof settings.$inferSelect

export const matchStatusEnum = d.pgEnum("match_status", [
  "scheduled",
  "drafting",
  "runs",
  "completed"
])

export const matches = d.snakeCase.table(
  "matches",
  {
    id,
    name: d.text().notNull(),
    team1Id: d
      .text()
      .notNull()
      .references(() => teams.id),
    team2Id: d
      .text()
      .notNull()
      .references(() => teams.id),
    refereeUserId: d.text().references(() => users.id),
    status: matchStatusEnum().notNull(),
    startsAt: d.timestamp({ withTimezone: true }).notNull(),
    ...timestamps
  },
  (t) => [d.check("matches_distinct_teams", sql`${t.team1Id} <> ${t.team2Id}`)]
)
export const MatchSchema = createSelectSchema(matches)
export type Match = typeof matches.$inferSelect
