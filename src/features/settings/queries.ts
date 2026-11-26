import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { db } from "@/db"

export async function getSettings() {
  "use cache"
  cacheLife("max")
  cacheTag("settings")

  const settings = await db.query.settings.findFirst()
  if (!settings) throw new Error("Settings is missing")

  return settings
}
