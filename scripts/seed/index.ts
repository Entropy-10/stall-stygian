import "varlock/auto-load"

import { drizzle } from "drizzle-orm/postgres/neon-ws"
import * as gdb from "genshin-db"
import { ENV } from "varlock/env"

import {
  characters,
  playerCharacters,
  playerWeapons,
  players,
  settings,
  teams,
  users,
  weapons
} from "@/db/schema"
import { CHARACTER_COSTS_LENGTH, WEAPON_COSTS_LENGTH } from "@/lib/genshin"

import { buildBoxRows } from "./boxes"
import { getCharacterCosts } from "./gsheets"
import { slugify } from "./helpers"
import { ELEMENT_TYPE_MAP, WEAPON_TYPE_MAP } from "./mappings"
import { playerRows, teamRows, userRows } from "./teams"

const db = drizzle(ENV.DATABASE_URL)

const characterRows: (typeof characters.$inferInsert)[] = []
const characterCosts = await getCharacterCosts()

for (const character of gdb.characters("names", { matchCategories: true })) {
  const info = gdb.characters(character)
  if (!info) {
    console.log("WARN | failed to get info for character:", character)
    continue
  }

  const cost = characterCosts.get(info.name)
  if (!cost) {
    console.log(`WARN | no cost found for ${info.name} defaulting to 0 cost`)
  }

  characterRows.push({
    name: info.name,
    slug: slugify(info.name),
    element: ELEMENT_TYPE_MAP[info.elementType],
    rarity: info.rarity,
    costs: cost ?? Array.from({ length: CHARACTER_COSTS_LENGTH }, () => 0),
    draftable: !!cost
  })
}

const weaponRows: (typeof weapons.$inferInsert)[] = []

for (const weapon of gdb.weapons("names", { matchCategories: true })) {
  const info = gdb.weapons(weapon)
  if (!info) {
    console.log("WARN | failed to get info for weapon:", weapon)
    continue
  }

  // weird weapon that you can't even play with technically (ask Teddy)
  // and causes issues because two exist with the same name??? (again ask Teddy)
  if (info.name === "Prized Isshin Blade") continue

  weaponRows.push({
    name: info.name,
    slug: slugify(info.name),
    type: WEAPON_TYPE_MAP[info.weaponType],
    rarity: info.rarity,
    costs: Array.from({ length: WEAPON_COSTS_LENGTH }, () => 0)
  })
}

const insertedCharacters = await db
  .insert(characters)
  .values(characterRows)
  .onConflictDoNothing({ target: characters.slug })
  .returning({ id: characters.id })

const insertedWeapons = await db
  .insert(weapons)
  .values(weaponRows)
  .onConflictDoNothing({ target: weapons.slug })
  .returning({ id: weapons.id })

console.log(
  `Inserted ${insertedCharacters.length} characters and ${insertedWeapons.length} weapons`
)

const { usersCount, teamsCount, playersCount } = await db.transaction(
  async (tx) => {
    const insertedUsers = await tx
      .insert(users)
      .values(userRows)
      .onConflictDoNothing({ target: users.id })
      .returning({ id: users.id })

    const insertedTeams = await tx
      .insert(teams)
      .values(teamRows)
      .onConflictDoNothing({ target: teams.id })
      .returning({ id: teams.id })

    const insertedPlayers = await tx
      .insert(players)
      .values(playerRows)
      .onConflictDoNothing({ target: players.id })
      .returning({ id: players.id })

    return {
      usersCount: insertedUsers.length,
      teamsCount: insertedTeams.length,
      playersCount: insertedPlayers.length
    }
  }
)

console.log(
  `Inserted ${usersCount} users, ${teamsCount} teams and ${playersCount} players`
)

const insertedSettings = await db
  .insert(settings)
  .values({ id: "seed-settings" })
  .onConflictDoNothing({ target: settings.id })
  .returning({ id: settings.id })

console.log(`Inserted ${insertedSettings.length} settings row`)

const [allCharacters, allWeapons] = await Promise.all([
  db.select({ id: characters.id }).from(characters).orderBy(characters.slug),
  db.select({ id: weapons.id }).from(weapons).orderBy(weapons.slug)
])

const boxRows = buildBoxRows(
  playerRows.flatMap((player) => (player.id ? [player.id] : [])),
  allCharacters.map((character) => character.id),
  allWeapons.map((weapon) => weapon.id)
)

const { boxCharactersCount, boxWeaponsCount } = await db.transaction(
  async (tx) => {
    const insertedBoxCharacters = await tx
      .insert(playerCharacters)
      .values(boxRows.characterRows)
      .onConflictDoNothing()
      .returning({ playerId: playerCharacters.playerId })

    const insertedBoxWeapons = await tx
      .insert(playerWeapons)
      .values(boxRows.weaponRows)
      .onConflictDoNothing()
      .returning({ playerId: playerWeapons.playerId })

    return {
      boxCharactersCount: insertedBoxCharacters.length,
      boxWeaponsCount: insertedBoxWeapons.length
    }
  }
)

console.log(
  `Inserted ${boxCharactersCount} box characters and ${boxWeaponsCount} box weapons`
)

await db.$client.end()
