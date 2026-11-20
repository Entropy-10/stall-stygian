import { canModifySettings, requireStaff } from "@/lib/auth.server"

import { CostsList } from "./costs-list"
import { getCharacters } from "./queries"

export async function CostsListWrapper() {
  await requireStaff()

  const [characters, editable] = await Promise.all([
    getCharacters(),
    canModifySettings()
  ])

  return <CostsList characters={characters} editable={editable} />
}
