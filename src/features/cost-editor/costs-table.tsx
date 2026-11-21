"use client"

import type { Row } from "@tanstack/react-table"

import { createAppColumnHelper, useAppTable } from "@/components/table"
import type { features } from "@/components/table/context"
import {
  DataTableCell,
  DataTableFrame,
  DataTableHead,
  DataTableRow
} from "@/components/table/data-table"
import { CharacterAvatar } from "@/components/ui/character-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { TableBody, TableHeader, TableRow } from "@/components/ui/table"
import type { Character } from "@/db/schema"
import { CHARACTER_COSTS_LENGTH } from "@/db/schema/constants"
import {
  CharacterFormContext,
  CostField,
  CostsReadOnlyContext,
  DraftableField,
  useCharacterForm
} from "@/features/cost-editor/character-form"

const columnHelper = createAppColumnHelper<Character>()

function CharacterCell({ character }: { character: Character }) {
  return (
    <div className="flex items-center gap-3">
      <CharacterAvatar
        slug={character.slug}
        element={character.element}
        className="size-9 shrink-0"
      />
      <div className="flex flex-col leading-tight">
        <span className="font-medium">{character.name}</span>
        <span className="text-muted-foreground text-xs capitalize">
          {character.element} · {character.rarity}★
        </span>
      </div>
    </div>
  )
}

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Character",
    meta: { headClassName: "w-full" },
    cell: (info) => <CharacterCell character={info.row.original} />
  }),
  columnHelper.accessor("draftable", {
    header: "Draftable",
    meta: { headClassName: "pr-8", cellClassName: "pr-8" },
    cell: (info) => <DraftableField value={info.getValue()} />
  }),
  ...Array.from({ length: CHARACTER_COSTS_LENGTH }, (_, index) =>
    columnHelper.accessor((row) => row.costs[index], {
      id: `c${index}`,
      header: `c${index}`,
      meta: {
        headClassName: "px-1 text-center font-mono",
        cellClassName: "px-1"
      },
      cell: (info) => <CostField index={index} value={info.getValue()} />
    })
  )
])

const skeletonColumns = [
  {
    header: "Character",
    classes: { headClassName: "w-full" },
    cell: (
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 shrink-0" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-14" />
        </div>
      </div>
    )
  },
  {
    header: "Draftable",
    classes: { headClassName: "pr-8", cellClassName: "pr-8" },
    cell: <Skeleton className="h-[18.4px] w-8 rounded-full" />
  },
  ...Array.from({ length: CHARACTER_COSTS_LENGTH }, (_, index) => ({
    header: `c${index}`,
    classes: {
      headClassName: "px-1 text-center font-mono",
      cellClassName: "px-1"
    },
    cell: <Skeleton className="h-9 w-14 rounded-lg" />
  }))
]

export function CostsTableSkeleton() {
  return (
    <DataTableFrame aria-busy>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {skeletonColumns.map((column, index) => (
            <DataTableHead key={index} className={column.classes.headClassName}>
              {column.header}
            </DataTableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody>
        {Array.from({ length: 60 }, (_, rowIndex) => (
          <TableRow key={rowIndex} className="hover:bg-transparent">
            {skeletonColumns.map((column, index) => (
              <DataTableCell
                key={index}
                className={column.classes.cellClassName}
              >
                {column.cell}
              </DataTableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </DataTableFrame>
  )
}

function CharacterRow({ row }: { row: Row<typeof features, Character> }) {
  const form = useCharacterForm(row.original)

  return (
    <CharacterFormContext value={form}>
      <DataTableRow row={row} />
    </CharacterFormContext>
  )
}

export function CostsTable({
  characters,
  editable
}: {
  characters: Character[]
  editable: boolean
}) {
  const table = useAppTable({ columns, data: characters }, (state) => state)

  return (
    <table.AppTable>
      <table.DataTable>
        <CostsReadOnlyContext value={!editable}>
          {table.getRowModel().rows.map((row) => (
            <CharacterRow key={row.original.id} row={row} />
          ))}
        </CostsReadOnlyContext>
      </table.DataTable>
    </table.AppTable>
  )
}
