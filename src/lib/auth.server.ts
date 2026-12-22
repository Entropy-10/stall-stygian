import "server-only"

import { cacheLife } from "next/cache"
import { headers } from "next/headers"
import { forbidden, unauthorized } from "next/navigation"

import { db } from "@/db"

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

export async function getCurrentPlayerId() {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return null

  const player = await db.query.players.findFirst({
    where: { userId: user.id },
    columns: { id: true }
  })

  return player?.id ?? null
}

export async function requireUser() {
  if (!(await getCurrentUser())) unauthorized()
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

async function canEditPlayerBox(userId: string, playerId: string) {
  const player = await db.query.players.findFirst({
    where: { id: playerId },
    columns: { userId: true }
  })
  if (!player) return false

  if (userId === player.userId) return true
  return false
}

/**
 * Whether the current authenticated user can edit the box for the given
 * player. Used when checking if a user can see the edit view of a box.
 *
 * @returns whether the user can edit the box
 **/
export async function canEditBox(playerId: string) {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return false

  return await canEditPlayerBox(user.id, playerId)
}

/**
 * Whether the current authenticated user can edit the box for
 * the given player. Used when modifying a player box.
 *
 * @throws {never} unauthorized if the user is not authenticated
 * @throws {never} forbidden if the user is not authorized to edit the box
 **/
export async function authorizeBoxChange(playerId: string) {
  const user = await getSessionUser()
  if (!user) unauthorized()

  if (!(await canEditPlayerBox(user.id, playerId))) forbidden()
}
