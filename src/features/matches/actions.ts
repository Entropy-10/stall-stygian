"use server"

import { updateTag } from "next/cache"

import { eq } from "drizzle-orm"
import * as v from "valibot"

import { db } from "@/db"
import { matches } from "@/db/schema"
import { requireStaff } from "@/lib/auth.server"

import { MatchFormSchema } from "./match-form-schema"
import type { MatchFormValues } from "./match-form-schema"

export async function upsertMatch(input: MatchFormValues, id?: string) {
  await requireStaff()

  const { success, issues, output } = v.safeParse(MatchFormSchema, input)
  if (!success) {
    return { error: issues[0].message }
  }

  const values = {
    name: output.name,
    team1Id: output.team1,
    team2Id: output.team2,
    refereeUserId: output.referee,
    startsAt: output.startDate
  }

  try {
    if (id) {
      const updated = await db
        .update(matches)
        .set(values)
        .where(eq(matches.id, id))
        .returning({ id: matches.id })

      if (updated.length === 0) {
        return { error: "Match not found" }
      }
    } else {
      await db.insert(matches).values({ ...values, status: "scheduled" })
    }
  } catch {
    return { error: "Couldn't save the match. Try again." }
  }

  updateTag("matches")
}
