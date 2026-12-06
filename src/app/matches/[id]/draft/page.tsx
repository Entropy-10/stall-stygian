import { Suspense } from "react"

import { StartHeader } from "@/features/draft/components/start/header"
import { StartTeam } from "@/features/draft/components/start/team"

export default function DraftPage({
  params
}: PageProps<"/matches/[id]/draft">) {
  return (
    <main className="mx-auto flex w-full max-w-284 flex-col gap-8 px-4 py-10">
      <Suspense>
        {params.then(({ id }) => (
          <StartHeader matchId={id} />
        ))}
      </Suspense>

      <Suspense>
        {params.then(({ id }) => (
          <div className="grid grid-cols-2 gap-6">
            <StartTeam matchId={id} teamNumber="team1" />
            <StartTeam matchId={id} teamNumber="team2" />
          </div>
        ))}
      </Suspense>
    </main>
  )
}
