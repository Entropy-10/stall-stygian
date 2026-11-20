"use client"

import {
  createColumnHelper,
  FlexRender,
  tableFeatures,
  useTable
} from "@tanstack/react-table"
import { cn } from "cn"
import type { Row } from "@tanstack/react-table"

import { CharacterAvatar } from "@/components/ui/character-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"
import type { Character as CharacterType } from "@/db/schema"
import { CHARACTER_COSTS_LENGTH as COSTS_LENGTH } from "@/db/schema/constants"
import {
  CharacterFormContext,
  CostField,
  CostsReadOnlyContext,
  DraftableField,
  useCharacterForm
} from "@/features/cost-editor/character-form"

const features = tableFeatures({})

const columnHelper = createColumnHelper<typeof features, CharacterType>()

function CharacterCell({ character }: { character: CharacterType }) {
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
    cell: (info) => <CharacterCell character={info.row.original} />
  }),
  columnHelper.accessor("draftable", {
    header: "Draftable",
    cell: (info) => <DraftableField value={info.getValue()} />
  }),
  ...Array.from({ length: COSTS_LENGTH }, (_, index) =>
    columnHelper.accessor((row) => row.costs[index], {
      header: `c${index}`,
      cell: (info) => <CostField index={index} value={info.getValue()} />
    })
  )
])

function headClassName(index: number) {
  return cn(
    "text-muted-foreground h-10 text-[11px] font-medium tracking-widest uppercase",
    index === 0 && "w-full pl-4",
    index === 1 && "pr-8",
    index >= 2 && "px-1 text-center font-mono last:pr-4"
  )
}

function cellClassName(index: number) {
  return cn(
    "py-2",
    index === 0 && "pl-4",
    index === 1 && "pr-8",
    index >= 2 && "px-1 last:pr-4"
  )
}

const SKELETON_HEADERS = [
  "Character",
  "Draftable",
  ...Array.from({ length: COSTS_LENGTH }, (_, index) => `c${index}`)
]

export function CostsListSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border bg-black/20">
      <Table aria-busy>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {SKELETON_HEADERS.map((header, index) => (
              <TableHead key={header} className={headClassName(index)}>
                {header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {Array.from({ length: 60 }, (_, rowIndex) => (
            <TableRow key={rowIndex} className="hover:bg-transparent">
              {SKELETON_HEADERS.map((header, index) => (
                <TableCell key={header} className={cellClassName(index)}>
                  {index === 0 && (
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-9 shrink-0" />
                      <div className="flex flex-col gap-1.5">
                        <Skeleton className="h-3.5 w-28" />
                        <Skeleton className="h-3 w-14" />
                      </div>
                    </div>
                  )}
                  {index === 1 && (
                    <Skeleton className="h-[18.4px] w-8 rounded-full" />
                  )}
                  {index >= 2 && <Skeleton className="h-9 w-14 rounded-lg" />}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function CharacterRow({ row }: { row: Row<typeof features, CharacterType> }) {
  const form = useCharacterForm(row.original)

  return (
    <CharacterFormContext value={form}>
      <TableRow>
        {row.getAllCells().map((cell, index) => (
          <TableCell key={cell.id} className={cellClassName(index)}>
            <FlexRender cell={cell} />
          </TableCell>
        ))}
      </TableRow>
    </CharacterFormContext>
  )
}

export function CostsList({
  characters,
  editable
}: {
  characters: CharacterType[]
  editable: boolean
}) {
  const table = useTable(
    { features, columns, data: characters },
    (state) => state
  )

  return (
    <div className="overflow-hidden rounded-xl border bg-black/20">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header, index) => (
                <TableHead key={header.id} className={headClassName(index)}>
                  <table.FlexRender header={header} />
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>

        <TableBody>
          <CostsReadOnlyContext value={!editable}>
            {table.getRowModel().rows.map((row) => (
              <CharacterRow key={row.original.id} row={row} />
            ))}
          </CostsReadOnlyContext>
        </TableBody>
      </Table>
    </div>
  )
}
