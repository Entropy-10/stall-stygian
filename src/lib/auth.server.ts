import "server-only"

import { cacheLife } from "next/cache"
import { headers } from "next/headers"
import { forbidden, unauthorized } from "next/navigation"

import { auth } from "./auth"

type Permissions = Record<string, string[]>

async function getSessionUser() {
  const session = await auth.api.getSession({ headers: await headers() })
  return session?.user ?? null
}

async function checkPermissions(userId: string, permissions: Permissions) {
  const { success } = await auth.api.userHasPermission({
    body: { userId, permissions }
  })
  return success
}

export async function getCurrentUser() {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return null

  return {
    id: user.id,
    name: user.name,
    image: user.image ?? null,
    role: user.role ?? null
  }
}

async function hasPermission(resource: string, action: string) {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return false

  return await checkPermissions(user.id, { [resource]: [action] })
}

export function isStaff() {
  return hasPermission("settings", "view")
}

export function canModifySettings() {
  return hasPermission("settings", "modify")
}

export async function requireStaff() {
  if (!(await getCurrentUser())) unauthorized()
  if (!(await isStaff())) forbidden()
}

export async function authorizeSettingsChange() {
  const user = await getSessionUser()
  if (!user) unauthorized()

  const allowed = await checkPermissions(user.id, { settings: ["modify"] })
  if (!allowed) forbidden()
}
