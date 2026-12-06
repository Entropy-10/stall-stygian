import { Button } from "@/components/ui/button"
import { isMyTeam } from "@/lib/auth.server"

export async function PlayerActions({ teamId }: { teamId: string }) {
  const isTeam = await isMyTeam(teamId)

  if (!isTeam) return null

  return (
    <div className="grid gap-2">
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary">Spectate</Button>
        <Button variant="secondary">Draft</Button>
      </div>

      <Button>Ready</Button>
    </div>
  )
}
