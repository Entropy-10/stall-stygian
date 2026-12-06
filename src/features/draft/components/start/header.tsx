import { format } from "date-fns"

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card"
import { getMatch } from "@/features/matches/queries"
import { canViewDraft } from "@/lib/auth.server"
import { DATE_FORMAT, TIME_FORMAT } from "@/utils/dates"
import { TEAM_COLORS } from "@/utils/team"

export async function StartHeader({ matchId }: { matchId: string }) {
  await canViewDraft(matchId)
  const match = await getMatch(matchId)

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>
            <span className={TEAM_COLORS["team1"]["text"]}>
              {match.team1.name}
            </span>
            <span> vs </span>
            <span className={TEAM_COLORS["team2"]["text"]}>
              {match.team2.name}
            </span>
          </CardTitle>
          <CardDescription className="flex gap-2">
            <span>
              Scheduled {format(match.startsAt, DATE_FORMAT)} •{" "}
              {format(match.startsAt, TIME_FORMAT)}
            </span>
            |<span>Referee {match.referee?.name}</span>
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
