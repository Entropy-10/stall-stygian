import type { players, teams, users } from "@/db/schema"

const TEAMS = [
  {
    id: "seed-team-1",
    name: "Abyssal Tide",
    players: [
      {
        name: "Kazuha Main",
        genshinUsername: "LeafOnTheWind",
        genshinUid: "600000001"
      },
      {
        name: "Hydro Enjoyer",
        genshinUsername: "RainMaker",
        genshinUid: "600000002"
      },
      {
        name: "Shield Bot",
        genshinUsername: "GeoWall",
        genshinUid: "600000003"
      },
      {
        name: "Crit Chaser",
        genshinUsername: "FiftyFifty",
        genshinUid: "600000004"
      }
    ]
  },
  {
    id: "seed-team-2",
    name: "Spiral Ascent",
    players: [
      {
        name: "Pyro Archon",
        genshinUsername: "EmberWake",
        genshinUid: "700000001"
      },
      {
        name: "Cryo Queen",
        genshinUsername: "FrostLotus",
        genshinUid: "700000002"
      },
      {
        name: "Thunder Drum",
        genshinUsername: "StaticBloom",
        genshinUid: "700000003"
      },
      {
        name: "Dendro Gardener",
        genshinUsername: "SproutLeaf",
        genshinUid: "700000004"
      }
    ]
  }
]

export const userRows: (typeof users.$inferInsert)[] = TEAMS.flatMap((team) =>
  team.players.map((player, i) => ({
    id: `${team.id}-user-${i + 1}`,
    name: player.name,
    email: `${team.id}-user-${i + 1}@example.com`,
    emailVerified: true
  }))
)

export const teamRows: (typeof teams.$inferInsert)[] = TEAMS.map((team) => ({
  id: team.id,
  name: team.name,
  captainUserId: `${team.id}-user-1`,
  approved: true
}))

export const playerRows: (typeof players.$inferInsert)[] = TEAMS.flatMap(
  (team) =>
    team.players.map((player, i) => ({
      id: `${team.id}-player-${i + 1}`,
      teamId: team.id,
      userId: `${team.id}-user-${i + 1}`,
      genshinUid: player.genshinUid,
      genshinUsername: player.genshinUsername
    }))
)
