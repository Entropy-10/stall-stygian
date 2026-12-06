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
  Whether the current authenticated user can edit the box for the given
  player. Used when checking if a user can see the edit view of a box.

  @returns whether the user can edit the box
**/
export async function canEditBox(playerId: string) {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return false

  return await canEditPlayerBox(user.id, playerId)
}

/**
  Whether the current authenticated user can edit the box for
  the given player. Used when modifying a player box.

  @throws {never} unauthorized if the user is not authenticated
  @throws {never} forbidden if the user is not authorized to edit the box
**/
export async function authorizeBoxChange(playerId: string) {
  const user = await getSessionUser()
  if (!user) unauthorized()

  if (!(await canEditPlayerBox(user.id, playerId))) forbidden()
}

async function userIsApartOfDraft(matchId: string, userId: string) {
  const draftTeam = await db.query.matches.findFirst({
    where: { id: matchId },
    with: {
      referee: {
        columns: { id: true }
      },
      team1: {
        columns: { id: true },
        with: { players: { columns: { userId: true } } }
      },
      team2: {
        columns: { id: true },
        with: { players: { columns: { userId: true } } }
      }
    }
  })
  if (!draftTeam) return false

  // can view if user is the referee
  if (draftTeam.referee?.id === userId) return true

  // can view if user is on one of the draft teams
  const userIsOnTeam1 = draftTeam.team1.players.some((p) => p.userId === userId)
  const userIsOnTeam2 = draftTeam.team2.players.some((p) => p.userId === userId)

  return userIsOnTeam1 || userIsOnTeam2
}

async function getUserTeam(userId: string, teamId: string) {
  const draftTeam = await db.query.teams.findFirst({
    where: { players: { userId } }
  })
  return draftTeam?.id === teamId
}

export async function canViewDraft(matchId: string) {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return unauthorized()

  const hasPermission = await checkPermissions(user.id, { draft: ["join"] })
  const isApartOfDraft = await userIsApartOfDraft(matchId, user.id)
  if (!hasPermission || !isApartOfDraft) forbidden()
}

export async function isMyTeam(teamId: string) {
  "use cache: private"
  cacheLife("default")

  const user = await getSessionUser()
  if (!user) return false

  return await getUserTeam(user.id, teamId)
}

export async function authorizeRefereeDraftAction(refereeId: string) {
  const user = await getSessionUser()
  if (!user) unauthorized()

  const hasPermission = await checkPermissions(user.id, { draft: ["modify"] })
  if (!hasPermission || refereeId !== user.id) forbidden()
}
