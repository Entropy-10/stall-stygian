import { CharacterAvatar } from "@/components/ui/character-avatar"
import type { Character as CharacterType } from "@/db/schema"

export function Character({ character }: { character: CharacterType }) {
  return (
    <div className="flex gap-2">
      <CharacterAvatar slug={character.slug} element={character.element} />
      <div>
        <span>{character.name}</span>
        <div className="flex gap-1">
          <span>{character.element}</span>•<span>{character.rarity}</span>
        </div>
      </div>
    </div>
  )
}
