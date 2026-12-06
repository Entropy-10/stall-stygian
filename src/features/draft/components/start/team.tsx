import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getMatch } from "@/features/matches/queries"
import { TEAM_COLORS } from "@/utils/team"

import { PlayerActions } from "./player-actions"

export async function StartTeam({
  matchId,
  teamNumber
}: {
  matchId: string
  teamNumber: "team1" | "team2"
}) {
  const match = await getMatch(matchId)
  const team = match[teamNumber]

  return (
    <Card>
      <CardHeader>
        <CardTitle className={TEAM_COLORS[teamNumber]["text"]}>
          {team.name}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="gap-0 divide-y rounded-xl border p-0">
          {team.players.map((player) => (
            <div key={player.id} className="px-4 py-2">
              <div className="flex gap-2">
                {player.genshinUsername}
                {team.captain.id === player.userId && (
                  <Badge variant="outline">Captain</Badge>
                )}
              </div>
            </div>
          ))}
        </div>

        <PlayerActions teamId={team.id} />
      </CardContent>
    </Card>
  )
}
