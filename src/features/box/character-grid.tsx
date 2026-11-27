import type { Character } from "@/db/schema"

import { CharacterCard, CharacterCardSkeleton } from "./character-card"
import type { OwnedCharacter } from "./queries"

export type OwnedCharacterChange = Omit<OwnedCharacter, "characterId"> | null

export interface CharacterEntry {
  character: Character
  owned: OwnedCharacter | null
  cost: number | null
}

export function CharacterGrid({
  entries,
  onChange
}: {
  entries: CharacterEntry[]
  onChange?: (
    characterId: string,
    changedCharacter: OwnedCharacterChange
  ) => void
}) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3">
      {entries.map((entry) => (
        <CharacterCard
          key={entry.character.id}
          {...entry}
          onChange={(val) => onChange?.(entry.character.id, val)}
        />
      ))}
    </div>
  )
}

export function CharacterGridSkeleton() {
  return (
    <div
      aria-busy
      className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3"
    >
      {Array.from({ length: 24 }, (_, index) => (
        <CharacterCardSkeleton key={index} />
      ))}
    </div>
  )
}
