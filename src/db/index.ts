import "server-only"

import { drizzle } from "drizzle-orm/postgres-js"
import { ENV } from "varlock/env"

import { relations } from "./relations"
import { authRelations } from "./schema/auth"

export const db = drizzle(ENV.DATABASE_URL, {
  relations: { ...relations, ...authRelations }
})
