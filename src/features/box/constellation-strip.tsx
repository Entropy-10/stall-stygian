"use client"

import { cn } from "cn"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { MAX_CONSTELLATION } from "@/lib/genshin"

const constellations = Array.from(
  { length: MAX_CONSTELLATION + 1 },
  (_, index) => String(index)
)

interface ConstellationStripProps {
  value: number | null
  onChange?: (value: number | null) => void
}

export function ConstellationStrip({
  value,
  onChange
}: ConstellationStripProps) {
  return (
    <ToggleGroup
      aria-label="Constellation"
      value={value === null ? [] : [String(value)]}
      onValueChange={(next) => {
        const constellation = constellations.indexOf(next[0])
        onChange?.(constellation === -1 ? null : constellation)
      }}
      variant="outline"
      size="sm"
      spacing={0}
      disabled={!onChange}
      className="w-full"
    >
      {constellations.map((constellation) => (
        <ToggleGroupItem
          key={constellation}
          value={constellation}
          aria-label={`C${constellation}`}
          className={cn(
            "data-pressed:border-primary data-pressed:bg-primary data-pressed:text-primary-foreground data-pressed:hover:bg-primary/90 h-6 min-w-0 flex-1 px-0 font-mono text-xs disabled:opacity-100 data-disabled:opacity-100",
            onChange && "cursor-pointer"
          )}
        >
          {constellation}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
