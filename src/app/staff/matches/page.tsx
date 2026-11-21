import { Suspense } from "react"

import { Button } from "@/components/ui/button"
import { MatchesTableSkeleton } from "@/features/matches/matches-table"
import { MatchesTableWrapper } from "@/features/matches/matches-table-wrapper"
import { NewMatchDialogWrapper } from "@/features/matches/new-match-dialog-wrapper"

export default function MatchesPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between">
        <h2 className="text-xl font-bold">Matches</h2>
        <Suspense fallback={<Button disabled>New Match</Button>}>
          <NewMatchDialogWrapper />
        </Suspense>
      </div>

      <Suspense fallback={<MatchesTableSkeleton />}>
        <MatchesTableWrapper />
      </Suspense>
    </div>
  )
}
