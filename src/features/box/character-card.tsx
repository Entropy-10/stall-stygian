import Image from "next/image"

import { cn } from "cn"

import { Card, CardContent } from "@/components/ui/card"
import { elementBackgrounds } from "@/components/ui/character-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import type { Character } from "@/db/schema"
import { DEFAULT_CHARACTER_LEVEL } from "@/lib/genshin"
import type { CharacterLevel } from "@/lib/genshin"

import { ConstellationStrip } from "./constellation-strip"
import { LevelSelect } from "./level-select"
import type { OwnedChange } from "./character-grid"
import type { OwnedCharacter } from "./queries"

export function CharacterCard({
  character,
  owned,
  cost,
  onChange
}: {
  character: Character
  owned: OwnedCharacter | null
  cost: number | null
  onChange?: (next: OwnedChange) => void
}) {
  const level = owned?.level ?? DEFAULT_CHARACTER_LEVEL

  const addAtC0 =
    !owned && onChange ? () => onChange({ constellation: 0, level }) : undefined

  const changeLevel =
    owned && onChange
      ? (next: CharacterLevel) =>
          onChange({ constellation: owned.constellation, level: next })
      : undefined

  const changeConstellation =
    onChange &&
    ((constellation: number | null) =>
      onChange(constellation === null ? null : { constellation, level }))

  const summary = (
    <>
      <div
        className={cn(
          "relative aspect-230/256",
          elementBackgrounds[character.element]
        )}
      >
        <Image
          src={`/characters/${character.slug}.webp`}
          alt={character.name}
          fill
          sizes="10rem"
          className="object-cover"
        />
        {owned && (
          <div className="absolute top-2 left-2">
            <LevelSelect value={owned.level} onChange={changeLevel} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-2 pt-2">
        <span className="truncate font-medium">{character.name}</span>
        <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
          {cost === null ? "—" : cost.toFixed(2)}
        </span>
      </div>
    </>
  )

  return (
    <Card
      size="sm"
      className={cn(
        "gap-0 py-0 transition-[opacity,filter]",
        addAtC0 && "hover:opacity-80"
      )}
    >
      {addAtC0 ? (
        <button
          type="button"
          onClick={addAtC0}
          aria-label={`Add ${character.name} at C0`}
          className="focus-visible:ring-ring/50 flex cursor-pointer flex-col text-left outline-none focus-visible:ring-3 focus-visible:ring-inset"
        >
          {summary}
        </button>
      ) : (
        <div className="flex flex-col">{summary}</div>
      )}

      <CardContent className="px-2 py-2">
        <ConstellationStrip
          value={owned?.constellation ?? null}
          onChange={changeConstellation}
        />
      </CardContent>
    </Card>
  )
}

export function CharacterCardSkeleton() {
  return (
    <Card size="sm" className="gap-0 py-0">
      <Skeleton className="aspect-230/256 rounded-none" />
      <CardContent className="gap-2 px-2 py-2">
        <div className="flex h-5 items-center justify-between gap-2">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-3 w-8" />
        </div>
        <Skeleton className="h-6 w-full" />
      </CardContent>
    </Card>
  )
}
