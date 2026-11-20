import { getCurrentUser, isStaff } from "@/lib/auth.server"
import { parseRoles } from "@/utils/roles"

import { SignInButton } from "./sign-in-button"
import { UserMenu } from "./user-menu"

export async function UserButton() {
  const [user, staff] = await Promise.all([getCurrentUser(), isStaff()])

  if (!user) {
    return <SignInButton />
  }

  return (
    <UserMenu
      name={user.name}
      image={user.image}
      roles={parseRoles(user.role)}
      staff={staff}
    />
  )
}
