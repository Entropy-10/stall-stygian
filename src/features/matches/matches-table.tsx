"use client"

import Link from "next/link"

import { format } from "date-fns"
import type { VariantProps } from "class-variance-authority"

import { createAppColumnHelper, useAppTable } from "@/components/table"
import {
  DataTableCell,
  DataTableFrame,
  DataTableHead
} from "@/components/table/data-table"
import { Badge } from "@/components/ui/badge"
import type { badgeVariants } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { TableBody, TableHeader, TableRow } from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip"
import type { Match } from "@/db/schema"
import { useHydrated } from "@/hooks/use-hydrated"
import { DATE_FORMAT, TIME_FORMAT, utc } from "@/utils/dates"

import { startDraft } from "../draft/actions"
import { MatchDialog } from "./match-dialog"
import type { MatchList } from "./queries"

type MatchListItem = MatchList[number]

// TBD not 100% sure on what the action will be for each status
const statuses: Record<
  Match["status"],
  {
    label: string
    variant: VariantProps<typeof badgeVariants>["variant"]
    action: string
  }
> = {
  scheduled: { label: "Scheduled", variant: "outline", action: "Edit" },
  drafting: { label: "Drafting", variant: "default", action: "Open draft" },
  runs: { label: "Runs", variant: "default", action: "View" },
  completed: { label: "Completed", variant: "secondary", action: "View" }
}

function WhenSkeleton() {
  return (
    <div className="flex flex-col gap-1.5">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-3 w-14" />
    </div>
  )
}

function WhenCell({ date }: { date: Date }) {
  const hydrated = useHydrated()

  if (!hydrated) return <WhenSkeleton />

  return (
    <Tooltip>
      <TooltipTrigger className="flex flex-col text-left">
        <span>{format(date, DATE_FORMAT)}</span>
        <span className="text-muted-foreground text-xs">
          {format(date, TIME_FORMAT)}
        </span>
      </TooltipTrigger>
      <TooltipContent>
        {format(date, `${DATE_FORMAT}, ${TIME_FORMAT}`, { in: utc })} UTC
      </TooltipContent>
    </Tooltip>
  )
}

const columnHelper = createAppColumnHelper<MatchListItem>()

const columns = columnHelper.columns([
  columnHelper.accessor("startsAt", {
    header: "When",
    meta: { headClassName: "w-40 px-4", cellClassName: "px-4 py-3" },
    cell: (info) => <WhenCell date={info.getValue()} />
  }),
  columnHelper.accessor("name", {
    header: "Match",
    meta: { headClassName: "px-4", cellClassName: "px-4 py-3" },
    cell: (info) => (
      <div className="flex flex-col">
        <span className="font-medium">
          {info.row.original.team1.name} vs {info.row.original.team2.name}
        </span>
        <span className="text-muted-foreground text-xs">{info.getValue()}</span>
      </div>
    )
  }),
  columnHelper.accessor("referee", {
    header: "Referee",
    meta: { headClassName: "w-44 px-4", cellClassName: "px-4 py-3" },
    cell: (info) =>
      info.getValue()?.name ?? (
        <span className="text-muted-foreground">Unassigned</span>
      )
  }),
  columnHelper.accessor("status", {
    header: "Status",
    meta: { headClassName: "w-36 px-4", cellClassName: "px-4 py-3" },
    cell: (info) => {
      const status = statuses[info.getValue()]
      return <Badge variant={status.variant}>{status.label}</Badge>
    }
  }),
  columnHelper.display({
    id: "actions",
    meta: { headClassName: "px-4", cellClassName: "px-4 py-3 text-right" },
    cell: (info) => {
      const match = info.row.original
      const { action } = statuses[match.status]

      if (match.status === "scheduled") {
        return (
          <>
            <MatchDialog
              match={match}
              trigger={
                <Button variant="ghost" size="sm">
                  {action}
                </Button>
              }
            />

            {match.refereeId && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => startDraft(match.id)}
              >
                Start Draft
              </Button>
            )}
          </>
        )
      } else if (match.status === "drafting") {
        return (
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            render={<Link href={`/matches/${match.id}/draft`}>{action}</Link>}
          />
        )
      } else if (match.status === "runs") {
        return (
          <Button variant="ghost" size="sm">
            {action}
          </Button>
        )
      } else if (match.status === "completed") {
        return (
          <Button variant="ghost" size="sm">
            {action}
          </Button>
        )
      }
    }
  })
])

interface MatchesTableProps {
  matches: MatchListItem[]
}

export function MatchesTable({ matches }: MatchesTableProps) {
  const table = useAppTable({ columns, data: matches }, (state) => state)

  return (
    <table.AppTable>
      <table.DataTable />
    </table.AppTable>
  )
}

const skeletonColumns = [
  {
    header: "When",
    classes: { headClassName: "w-40 px-4", cellClassName: "px-4 py-3" },
    cell: <WhenSkeleton />
  },
  {
    header: "Match",
    classes: { headClassName: "px-4", cellClassName: "px-4 py-3" },
    cell: (
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-3 w-16" />
      </div>
    )
  },
  {
    header: "Referee",
    classes: { headClassName: "w-44 px-4", cellClassName: "px-4 py-3" },
    cell: <Skeleton className="h-4 w-20" />
  },
  {
    header: "Status",
    classes: { headClassName: "w-36 px-4", cellClassName: "px-4 py-3" },
    cell: <Skeleton className="h-5 w-20 rounded-full" />
  },
  {
    header: "",
    classes: { headClassName: "px-4", cellClassName: "px-4 py-3 text-right" },
    cell: <Skeleton className="ml-auto h-8 w-16" />
  }
]

export function MatchesTableSkeleton() {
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
        {Array.from({ length: 5 }, (_, rowIndex) => (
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
