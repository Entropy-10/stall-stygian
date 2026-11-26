"use server"

import { updateTag } from "next/cache"

import { and, eq } from "drizzle-orm"
import * as v from "valibot"

import { db } from "@/db"
import { playerCharacters } from "@/db/schema"
import { authorizeBoxChange } from "@/lib/auth.server"
import { CHARACTER_LEVELS, MAX_CONSTELLATION } from "@/lib/genshin"

const boxCharacterSchema = v.object({
  playerId: v.string(),
  characterId: v.string()
})

const ownedCharacterSchema = v.object({
  ...boxCharacterSchema.entries,
  constellation: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(0),
    v.maxValue(MAX_CONSTELLATION)
  ),
  level: v.picklist(CHARACTER_LEVELS)
})

export type BoxCharacterInput = v.InferInput<typeof boxCharacterSchema>
export type OwnedCharacterInput = v.InferInput<typeof ownedCharacterSchema>

export async function setBoxCharacter(input: OwnedCharacterInput) {
  await authorizeBoxChange(input.playerId)

  const result = v.safeParse(ownedCharacterSchema, input)
  if (!result.success) {
    return { error: result.issues[0].message }
  }

  const { playerId, characterId, constellation, level } = result.output

  await db
    .insert(playerCharacters)
    .values({ playerId, characterId, constellation, level })
    .onConflictDoUpdate({
      target: [playerCharacters.playerId, playerCharacters.characterId],
      set: { constellation, level }
    })

  updateTag(`box-${playerId}`)
  return { error: null }
}

export async function removeBoxCharacter(input: BoxCharacterInput) {
  await authorizeBoxChange(input.playerId)

  const result = v.safeParse(boxCharacterSchema, input)
  if (!result.success) {
    return { error: result.issues[0].message }
  }

  const { playerId, characterId } = result.output

  await db
    .delete(playerCharacters)
    .where(
      and(
        eq(playerCharacters.playerId, playerId),
        eq(playerCharacters.characterId, characterId)
      )
    )

  updateTag(`box-${playerId}`)
  return { error: null }
}
