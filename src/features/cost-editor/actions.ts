"use server"

import { updateTag } from "next/cache"

import { eq } from "drizzle-orm"
import * as v from "valibot"

import { db } from "@/db"
import { characters } from "@/db/schema"
import { authorizeSettingsChange } from "@/lib/auth.server"
import { CHARACTER_COSTS_LENGTH } from "@/lib/genshin"

const updateCharacterSchema = v.object({
  id: v.string(),
  draftable: v.boolean(),
  costs: v.pipe(
    v.array(v.pipe(v.number(), v.minValue(0))),
    v.length(
      CHARACTER_COSTS_LENGTH,
      `A character needs ${CHARACTER_COSTS_LENGTH} costs`
    )
  )
})

export type UpdateCharacterInput = v.InferInput<typeof updateCharacterSchema>

export async function updateCharacter(input: UpdateCharacterInput) {
  await authorizeSettingsChange()

  const result = v.safeParse(updateCharacterSchema, input)
  if (!result.success) {
    return { error: result.issues[0].message }
  }

  const { id, ...changes } = result.output
  const updated = await db
    .update(characters)
    .set(changes)
    .where(eq(characters.id, id))
    .returning({ id: characters.id })

  if (updated.length === 0) {
    return { error: "Character not found" }
  }

  updateTag("characters")
  return { error: null }
}
