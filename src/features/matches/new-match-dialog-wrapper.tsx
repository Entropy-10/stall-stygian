import { Button } from "@/components/ui/button"
import { requireStaff } from "@/lib/auth.server"

import { getStaff } from "../staff/queries"
import { getTeams } from "../teams/queries"
import { MatchDialog } from "./match-dialog"
import { MatchOptionsProvider } from "./match-options"

export async function NewMatchDialogWrapper() {
  await requireStaff()

  const [staff, teams] = await Promise.all([getStaff(), getTeams()])

  return (
    <MatchOptionsProvider teams={teams} staff={staff}>
      <MatchDialog trigger={<Button>New Match</Button>} />
    </MatchOptionsProvider>
  )
}
