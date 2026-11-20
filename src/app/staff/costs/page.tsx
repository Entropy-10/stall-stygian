import { Suspense } from "react"

import { CostsListSkeleton } from "@/features/cost-editor/costs-list"
import { CostsListWrapper } from "@/features/cost-editor/costs-list-wrapper"

export default function CostsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold tracking-tight">Costs</h2>
      <Suspense fallback={<CostsListSkeleton />}>
        <CostsListWrapper />
      </Suspense>
    </div>
  )
}
