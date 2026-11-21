import { createTableHook } from "@tanstack/react-table"

import { cellContext, features, headerContext, tableContext } from "./context"
import { DataTable } from "./data-table"

export const { useAppTable, createAppColumnHelper } = createTableHook({
  features,
  tableContext,
  cellContext,
  headerContext,
  tableComponents: {
    DataTable
  }
})
