import { getCharacters } from "@/features/characters/queries"
import { canModifySettings, requireStaff } from "@/lib/auth.server"

import { CostsTable } from "./costs-table"

export async function CostsTableWrapper() {
  await requireStaff()

  const [characters, editable] = await Promise.all([
    getCharacters(),
    canModifySettings()
  ])

  return <CostsTable characters={characters} editable={editable} />
}
