import * as d from "drizzle-orm/pg-core"
import { customAlphabet } from "nanoid"

export const nanoid = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyz", 12)

export const id = d
  .text()
  .primaryKey()
  .$default(() => nanoid())

export const timestamps = {
  createdAt: d.timestamp({ withTimezone: true }).defaultNow().notNull(),
  updatedAt: d
    .timestamp({ withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date())
}
