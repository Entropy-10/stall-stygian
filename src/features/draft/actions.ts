"use server"

import { updateTag } from "next/cache"

import { eq } from "drizzle-orm"

import { db } from "@/db"
import { draftActions, matches } from "@/db/schema"
import { authorizeRefereeDraftAction } from "@/lib/auth.server"

async function getDraftMatch(matchId: string) {
  const match = await db.query.matches.findFirst({
    where: { id: matchId }
  })
  if (!match) throw new Error("Match not found")

  const { refereeId } = match
  if (!refereeId) throw new Error("No referee assigned")

  return { ...match, refereeId }
}

// potentially consider row locking on matches table to prevent
// concurrent draft starts. probably not necessary
export async function startDraft(matchId: string) {
  const { refereeId } = await getDraftMatch(matchId)

  await authorizeRefereeDraftAction(refereeId)

  await db.transaction(async (tx) => {
    await tx
      .update(matches)
      .set({ status: "drafting" })
      .where(eq(matches.id, matchId))

    // should always be the first action (aka sequence 1)
    // db will enforce this with a unique constraint
    await tx.insert(draftActions).values({
      matchId,
      action: "draft:start",
      userType: "referee",
      userId: refereeId,
      sequence: 1,
      payload: {}
    })
  })

  updateTag("matches")
}

interface ChangeRoleParams {
  matchId: string
  role: "spectator" | "drafter"
  expectedSequence: number
}

export async function changeRole(params: ChangeRoleParams) {
  const { matchId, role, expectedSequence } = params

  await db.insert(draftActions).values({
    matchId,
    action: "player:role:change",
    userType: "player",
    userId: "",
    sequence: expectedSequence,
    payload: { role }
  })

  updateTag(`match:${matchId}`)
}
