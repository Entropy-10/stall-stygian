"use client"

import { ChevronDownIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { CHARACTER_LEVELS } from "@/lib/genshin"
import type { CharacterLevel } from "@/lib/genshin"

export function LevelSelect({
  value,
  onChange
}: {
  value: CharacterLevel
  onChange?: (value: CharacterLevel) => void
}) {
  if (!onChange) {
    return (
      <Badge variant="secondary" className="font-mono tabular-nums">
        {value}
      </Badge>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            size="xs"
            className="font-mono tabular-nums"
          />
        }
      >
        {value}
        <ChevronDownIcon data-icon="inline-end" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => {
            const level = CHARACTER_LEVELS.find((l) => l === next)
            if (level) onChange(level)
          }}
        >
          {CHARACTER_LEVELS.map((level) => (
            <DropdownMenuRadioItem
              key={level}
              value={level}
              className="font-mono tabular-nums"
            >
              {level}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
