import { requireStaff } from "@/lib/auth.server"

import { getStaff } from "../staff/queries"
import { getTeams } from "../teams/queries"
import { MatchOptionsProvider } from "./match-options"
import { MatchesTable } from "./matches-table"
import { getMatches } from "./queries"

export async function MatchesTableWrapper() {
  await requireStaff()

  const [matches, staff, teams] = await Promise.all([
    getMatches(),
    getStaff(),
    getTeams()
  ])

  if (matches.length === 0) {
    return <p className="text-muted-foreground text-sm">No matches yet.</p>
  }

  return (
    <MatchOptionsProvider teams={teams} staff={staff}>
      <MatchesTable matches={matches} />
    </MatchOptionsProvider>
  )
}
