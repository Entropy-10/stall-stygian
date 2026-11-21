import type { ComponentProps, ReactNode } from "react"

import { FlexRender } from "@tanstack/react-table"
import { cn } from "cn"
import type { Row, RowData } from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table"

import { useTableContext } from "./context"
import type { features } from "./context"

declare module "@tanstack/table-core" {
  interface ColumnMeta<TFeatures, TData, TValue> {
    headClassName?: string
    cellClassName?: string
  }
}

export function DataTableFrame({
  className,
  ...props
}: ComponentProps<typeof Table>) {
  return (
    <div className="overflow-hidden rounded-xl border bg-black/20">
      <Table className={className} {...props} />
    </div>
  )
}

export function DataTableHead({
  className,
  ...props
}: ComponentProps<typeof TableHead>) {
  return (
    <TableHead
      className={cn(
        "text-muted-foreground h-10 text-[11px] font-medium tracking-widest uppercase first:pl-4 last:pr-4",
        className
      )}
      {...props}
    />
  )
}

export function DataTableCell({
  className,
  ...props
}: ComponentProps<typeof TableCell>) {
  return (
    <TableCell className={cn("first:pl-4 last:pr-4", className)} {...props} />
  )
}

export function DataTableRow<TData extends RowData>({
  row
}: {
  row: Row<typeof features, TData>
}) {
  return (
    <TableRow>
      {row.getAllCells().map((cell) => (
        <DataTableCell
          key={cell.id}
          className={cell.column.columnDef.meta?.cellClassName}
        >
          <FlexRender cell={cell} />
        </DataTableCell>
      ))}
    </TableRow>
  )
}

export function DataTable({ children }: { children?: ReactNode }) {
  const table = useTableContext()

  return (
    <DataTableFrame>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id} className="hover:bg-transparent">
            {headerGroup.headers.map((header) => (
              <DataTableHead
                key={header.id}
                className={header.column.columnDef.meta?.headClassName}
              >
                {header.isPlaceholder ? null : <FlexRender header={header} />}
              </DataTableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {children ??
          table
            .getRowModel()
            .rows.map((row) => <DataTableRow key={row.id} row={row} />)}
      </TableBody>
    </DataTableFrame>
  )
}
