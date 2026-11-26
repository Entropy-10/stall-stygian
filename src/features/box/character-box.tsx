"use client"

import { startTransition, useOptimistic, useState } from "react"

import { toast } from "sonner"

import type { Character } from "@/db/schema"

import { removeBoxCharacter, setBoxCharacter } from "./actions"
import { BoxFilters, defaultBoxFilters, matchesBoxFilters } from "./box-filters"
import { CharacterGrid } from "./character-grid"
import { getCharacterCost } from "./cost"
import type { CharacterEntry, OwnedChange } from "./character-grid"
import type { LevelCostSettings } from "./cost"
import type { OwnedCharacter } from "./queries"

interface OwnedUpdate {
  characterId: string
  next: OwnedChange
}

function applyOwnedUpdate(
  owned: OwnedCharacter[],
  { characterId, next }: OwnedUpdate
) {
  const rest = owned.filter((entry) => entry.characterId !== characterId)
  return next ? [...rest, { characterId, ...next }] : rest
}

export function CharacterBox({
  playerId,
  characters,
  owned,
  levelCosts,
  editable
}: {
  playerId: string
  characters: Character[]
  owned: OwnedCharacter[]
  levelCosts: LevelCostSettings
  editable: boolean
}) {
  const [filters, setFilters] = useState(defaultBoxFilters)
  const [optimisticOwned, addOptimisticUpdate] = useOptimistic(
    owned,
    applyOwnedUpdate
  )

  function changeOwned(characterId: string, next: OwnedChange) {
    startTransition(async () => {
      addOptimisticUpdate({ characterId, next })

      const { error } = await (
        next
          ? setBoxCharacter({ playerId, characterId, ...next })
          : removeBoxCharacter({ playerId, characterId })
      ).catch(() => ({ error: "Couldn't save the character. Try again." }))

      if (error) toast.error(error)
    })
  }

  const ownedById = new Map(
    optimisticOwned.map((entry) => [entry.characterId, entry])
  )

  const entries: CharacterEntry[] = characters.map((character) => {
    const entry = ownedById.get(character.id) ?? null

    return {
      character,
      owned: entry,
      cost:
        entry &&
        getCharacterCost(
          character,
          entry.constellation,
          entry.level,
          levelCosts
        )
    }
  })

  const shown = entries.filter((entry) => matchesBoxFilters(entry, filters))

  return (
    <div className="flex flex-col gap-4">
      <BoxFilters value={filters} onChange={setFilters} />

      {shown.length > 0 ? (
        <CharacterGrid
          entries={shown}
          onChange={editable ? changeOwned : undefined}
        />
      ) : (
        <p className="text-muted-foreground text-sm">
          No characters match these filters.
        </p>
      )}
    </div>
  )
}
