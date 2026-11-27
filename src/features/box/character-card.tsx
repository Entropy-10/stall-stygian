import Image from "next/image"

import { cn } from "cn"

import { Card, CardContent } from "@/components/ui/card"
import { elementBackgrounds } from "@/components/ui/character-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import type { Character } from "@/db/schema"
import { DEFAULT_CHARACTER_LEVEL } from "@/lib/genshin"

import { ConstellationStrip } from "./constellation-strip"
import { LevelSelect } from "./level-select"
import type { OwnedCharacterChange } from "./character-grid"
import type { OwnedCharacter } from "./queries"

interface CharacterCardProps {
  character: Character
  owned: OwnedCharacter | null
  cost: number | null
  onChange?: (next: OwnedCharacterChange) => void
}

export function CharacterCard({
  character,
  owned,
  cost,
  onChange
}: CharacterCardProps) {
  const level = owned?.level ?? DEFAULT_CHARACTER_LEVEL

  return (
    <Card
      size="sm"
      className={cn("gap-0 py-0 transition-[filter]", !owned && "grayscale")}
    >
      <div className="flex flex-col">
        <div
          className={cn(
            "relative aspect-9/10",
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
              <LevelSelect
                value={owned.level}
                onChange={(val) =>
                  onChange?.({ constellation: owned.constellation, level: val })
                }
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 px-2 pt-2">
          <span className="truncate font-medium">{character.name}</span>
          <span className="text-muted-foreground shrink-0 font-mono text-xs tabular-nums">
            {cost === null ? "—" : cost.toFixed(2)}
          </span>
        </div>
      </div>

      <CardContent className="px-2 py-2">
        <ConstellationStrip
          value={owned?.constellation ?? null}
          onChange={(val) =>
            onChange?.(val ? { constellation: val, level } : null)
          }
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
