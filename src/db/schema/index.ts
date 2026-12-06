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

// potentially switch captain to player id instead of user id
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

// no cascade on player or character deletion to preserve match replays
export const playerCharactersSnapshots = d.snakeCase.table(
  "player_characters_snapshots",
  {
    matchId: d
      .text()
      .notNull()
      .primaryKey()
      .references(() => matches.id, { onDelete: "cascade" }),
    playerId: d
      .text()
      .notNull()
      .references(() => players.id),
    characterId: d
      .text()
      .notNull()
      .references(() => characters.id),
    constellation: d.smallint().notNull(),
    level: d.smallint().$type<CharacterLevel>().notNull()
  }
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

// no cascade on player or weapon deletion to preserve match replays
export const playerWeaponsSnapshots = d.snakeCase.table(
  "player_weapons_snapshots",
  {
    matchId: d
      .text()
      .notNull()
      .primaryKey()
      .references(() => matches.id, { onDelete: "cascade" }),
    playerId: d
      .text()
      .notNull()
      .references(() => players.id),
    weaponId: d
      .text()
      .notNull()
      .references(() => weapons.id),
    refinement: d.smallint().notNull()
  }
)

export const settings = d.snakeCase.table(
  "settings",
  {
    id,
    bansPerTeam: d.smallint().notNull(),
    totalPickTime: d.smallint().notNull(), // seconds
    levelCostThreshold: d.real().notNull(),
    lowCostLevelBonuses: d.real().array().notNull(),
    highCostLevelBonuses: d.real().array().notNull(),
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

export const settingsSnapshots = d.snakeCase.table("settings_snapshots", {
  matchId: d
    .text()
    .notNull()
    .primaryKey()
    .references(() => matches.id, { onDelete: "cascade" }),
  bansPerTeam: d.smallint().notNull(),
  totalPickTime: d.smallint().notNull(), // seconds
  levelCostThreshold: d.real().notNull(),
  lowCostLevelBonuses: d.real().array().notNull(),
  highCostLevelBonuses: d.real().array().notNull()
})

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
    refereeId: d.text().references(() => users.id),
    status: matchStatusEnum().notNull(),
    startsAt: d.timestamp({ withTimezone: true }).notNull(),
    ...timestamps
  },
  (t) => [d.check("matches_distinct_teams", sql`${t.team1Id} <> ${t.team2Id}`)]
)
export const MatchSchema = createSelectSchema(matches)
export type Match = typeof matches.$inferSelect

export const draftActionEnum = d.pgEnum("draft_action", [
  // any user actions
  "user:join",
  "user:leave",
  // player actions
  "player:role:change",
  // team actions
  "team:ready",
  // character actions
  "character:pick",
  "character:ban",
  // draft actions
  "draft:start",
  "draft:end",
  "draft:timer:pause",
  "draft:timer:resume",
  "draft:undo"
])

export const draftUserTypeEnum = d.pgEnum("draft_action_user_type", [
  "player",
  "referee"
])

// use $type to specify the payload types once I
// figure out what each action needs
export const draftActions = d.snakeCase.table(
  "draft_actions",
  {
    id,
    sequence: d.integer().notNull(),
    matchId: d
      .text()
      .notNull()
      .references(() => matches.id),
    action: draftActionEnum().notNull(),
    payload: d.jsonb().notNull(),
    userType: draftUserTypeEnum().notNull(),
    userId: d
      .text()
      .notNull()
      .references(() => users.id),
    createdAt: d.timestamp({ withTimezone: true }).defaultNow().notNull()
  },
  (t) => [d.unique().on(t.matchId, t.sequence)]
)
export type DraftAction = typeof draftActions.$inferSelect
