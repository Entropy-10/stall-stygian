import { createAccessControl } from "better-auth/plugins/access"
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access"

const statement = {
  ...defaultStatements,
  settings: ["view", "modify"],
  draft: ["create", "modify", "delete", "join"]
} as const

export const ac = createAccessControl(statement)

const admin = ac.newRole({
  ...adminAc.statements,
  settings: ["view", "modify"],
  draft: ["create", "modify", "delete", "join"]
})

const referee = ac.newRole({
  settings: ["view"],
  draft: ["create", "modify", "delete", "join"]
})

const captain = ac.newRole({
  draft: ["join"]
})

const player = ac.newRole({
  draft: ["join"]
})

const user = ac.newRole({})

export const roles = {
  admin,
  referee,
  captain,
  player,
  user
}
