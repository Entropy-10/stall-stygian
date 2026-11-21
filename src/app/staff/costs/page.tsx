import { Suspense } from "react"

import { CostsTableSkeleton } from "@/features/cost-editor/costs-table"
import { CostsTableWrapper } from "@/features/cost-editor/costs-table-wrapper"

export default function CostsPage() {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Costs</h2>
      <Suspense fallback={<CostsTableSkeleton />}>
        <CostsTableWrapper />
      </Suspense>
    </div>
  )
}
