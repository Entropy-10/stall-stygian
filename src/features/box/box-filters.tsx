"use client"

import Image from "next/image"

import { SearchIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { ELEMENTS } from "@/lib/genshin"
import type { GenshinElement } from "@/lib/genshin"

import type { CharacterEntry } from "./character-grid"

const rarityOptions = [
  { value: "all", label: "All" },
  { value: "5", label: "5★" },
  { value: "4", label: "4★" }
] as const

const ownershipOptions = [
  { value: "all", label: "All" },
  { value: "owned", label: "Owned" },
  { value: "missing", label: "Not owned" }
] as const

export interface BoxFilterState {
  search: string
  element: GenshinElement | null
  rarity: (typeof rarityOptions)[number]["value"]
  ownership: (typeof ownershipOptions)[number]["value"]
}

export const defaultBoxFilters: BoxFilterState = {
  search: "",
  element: null,
  rarity: "all",
  ownership: "all"
}

export function matchesBoxFilters(
  { character, owned }: CharacterEntry,
  filters: BoxFilterState
) {
  const search = filters.search.trim().toLowerCase()

  if (search && !character.name.toLowerCase().includes(search)) return false
  if (filters.element && character.element !== filters.element) return false
  if (filters.rarity !== "all" && String(character.rarity) !== filters.rarity) {
    return false
  }
  if (filters.ownership === "owned" && !owned) return false
  if (filters.ownership === "missing" && owned) return false

  return true
}

function SegmentedFilter<T extends string>({
  label,
  options,
  value,
  onChange
}: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}) {
  return (
    <ToggleGroup
      aria-label={label}
      value={[value]}
      onValueChange={(next) => {
        const option = options.find((o) => o.value === next[0])
        if (option) onChange(option.value)
      }}
      variant="outline"
      spacing={0}
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value}>
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function BoxFilters({
  value,
  onChange
}: {
  value: BoxFilterState
  onChange: (value: BoxFilterState) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <InputGroup className="w-full sm:w-64">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          placeholder="Search..."
          aria-label="Search characters"
          value={value.search}
          onChange={(event) =>
            onChange({ ...value, search: event.target.value })
          }
        />
      </InputGroup>

      <ToggleGroup
        aria-label="Element"
        value={value.element ? [value.element] : []}
        onValueChange={(next) =>
          onChange({
            ...value,
            element: ELEMENTS.find((element) => element === next[0]) ?? null
          })
        }
        variant="outline"
        spacing={0}
      >
        {ELEMENTS.map((element) => (
          <ToggleGroupItem key={element} value={element} aria-label={element}>
            <Image
              src={`/elements/${element}.webp`}
              alt=""
              width={16}
              height={16}
            />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <SegmentedFilter
        label="Rarity"
        options={rarityOptions}
        value={value.rarity}
        onChange={(rarity) => onChange({ ...value, rarity })}
      />

      <SegmentedFilter
        label="Ownership"
        options={ownershipOptions}
        value={value.ownership}
        onChange={(ownership) => onChange({ ...value, ownership })}
      />
    </div>
  )
}

export function BoxFiltersSkeleton() {
  return (
    <div aria-busy className="flex flex-wrap items-center gap-2">
      <Skeleton className="h-9 w-full sm:w-64" />
      <Skeleton className="h-9 w-63" />
      <Skeleton className="h-9 w-28" />
      <Skeleton className="h-9 w-48" />
    </div>
  )
}
