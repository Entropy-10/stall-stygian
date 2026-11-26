import { notFound } from "next/navigation"

import { Skeleton } from "@/components/ui/skeleton"
import { getCharacters } from "@/features/characters/queries"
import { getSettings } from "@/features/settings/queries"
import { canEditBox, requireUser } from "@/lib/auth.server"

import { BoxFiltersSkeleton } from "./box-filters"
import { CharacterBox } from "./character-box"
import { CharacterGridSkeleton } from "./character-grid"
import { getPlayerBox } from "./queries"

export async function BoxWrapper({ playerId }: { playerId: string }) {
  await requireUser()

  const [player, characters, settings, editable] = await Promise.all([
    getPlayerBox(playerId),
    getCharacters(),
    getSettings(),
    canEditBox(playerId)
  ])

  if (!player) notFound()

  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold">{player.genshinUsername}</h2>
        <p className="text-muted-foreground text-sm">
          {player.team.name} · {player.characters.length}/{characters.length}{" "}
          characters
        </p>
      </div>

      <CharacterBox
        playerId={player.id}
        characters={characters}
        owned={player.characters}
        levelCosts={settings}
        editable={editable}
      />
    </>
  )
}

export function BoxSkeleton() {
  return (
    <>
      <div aria-busy className="flex flex-col gap-1">
        <Skeleton className="my-1 h-5 w-40" />
        <Skeleton className="my-0.5 h-4 w-48" />
      </div>
      <div className="flex flex-col gap-4">
        <BoxFiltersSkeleton />
        <CharacterGridSkeleton />
      </div>
    </>
  )
}
