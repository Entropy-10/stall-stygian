import { createAuthClient } from "better-auth/react"
import { ENV } from "varlock/env"

export const authClient = createAuthClient({
  baseURL: ENV.APP_URL
})

export async function signIn() {
  await authClient.signIn.social({
    provider: "discord"
  })
}
