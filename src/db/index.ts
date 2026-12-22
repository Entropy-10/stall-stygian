import "server-only"

import { createPool, drizzle } from "drizzle-orm/postgres/neon-ws"
import { ENV } from "varlock/env"

import { relations } from "./relations"
import { authRelations } from "./schema/auth"

const pool = createPool(ENV.DATABASE_URL)

export const db = drizzle({
  client: pool,
  relations: { ...relations, ...authRelations }
})
