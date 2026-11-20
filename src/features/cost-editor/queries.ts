import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"

export async function getCharacters() {
  "use cache"
  cacheLife("max")
  cacheTag("characters")

  return await db.query.characters.findMany({ orderBy: { name: "asc" } })
}
