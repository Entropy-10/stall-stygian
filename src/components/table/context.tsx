import { createTableHookContexts, tableFeatures } from "@tanstack/react-table"

export const features = tableFeatures({})

export const {
  tableContext,
  cellContext,
  headerContext,
  useTableContext,
  useCellContext,
  useHeaderContext
} = createTableHookContexts<typeof features>()
