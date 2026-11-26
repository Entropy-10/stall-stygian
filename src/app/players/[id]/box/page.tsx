import { Suspense } from "react"

import { BoxSkeleton, BoxWrapper } from "@/features/box/box-wrapper"

export default function PlayerBoxPage({
  params
}: PageProps<"/players/[id]/box">) {
  return (
    <main className="mx-auto flex w-full max-w-284 flex-col gap-8 px-4 py-10">
      <Suspense fallback={<BoxSkeleton />}>
        {params.then(({ id }) => (
          <BoxWrapper playerId={id} />
        ))}
      </Suspense>
    </main>
  )
}
