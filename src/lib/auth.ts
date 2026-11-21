import "server-only"

import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2"
import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { admin as adminPlugin } from "better-auth/plugins"
import { ENV } from "varlock/env"

import { db } from "@/db"
import * as schema from "@/db/schema"

import { ac, roles } from "./permissions"

export const auth = betterAuth({
  baseURL: ENV.APP_URL,
  secret: ENV.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
    usePlural: true
  }),
  socialProviders: {
    discord: {
      clientId: ENV.DISCORD_CLIENT_ID,
      clientSecret: ENV.DISCORD_CLIENT_SECRET
    }
  },
  plugins: [adminPlugin({ ac, roles }), nextCookies()]
})

export type Session = typeof auth.$Infer.Session
export type SessionUser = typeof auth.$Infer.Session.user
