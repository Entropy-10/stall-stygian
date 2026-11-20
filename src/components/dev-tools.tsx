"use client"

import { TanStackDevtools } from "@tanstack/react-devtools"
import { formDevtoolsPlugin } from "@tanstack/react-form-devtools"
import { tableDevtoolsPlugin } from "@tanstack/react-table-devtools"

export function DevTools() {
  return (
    <TanStackDevtools plugins={[formDevtoolsPlugin(), tableDevtoolsPlugin()]} />
  )
}
