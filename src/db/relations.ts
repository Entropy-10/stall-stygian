import { defineRelations } from "drizzle-orm"

import * as schema from "./schema"

export const relations = defineRelations(schema, (r) => ({
  characters: {
    playerCharacters: r.many.playerCharacters({
      from: r.characters.id,
      to: r.playerCharacters.characterId
    })
  },
  weapons: {
    playerWeapons: r.many.playerWeapons({
      from: r.weapons.id,
      to: r.playerWeapons.weaponId
    })
  },
  teams: {
    captain: r.one.users({
      from: r.teams.captainUserId,
      to: r.users.id,
      optional: false
    }),
    players: r.many.players({
      from: r.teams.id,
      to: r.players.teamId
    })
  },
  players: {
    team: r.one.teams({
      from: r.players.teamId,
      to: r.teams.id,
      optional: false
    }),
    user: r.one.users({
      from: r.players.userId,
      to: r.users.id,
      optional: false
    }),
    characters: r.many.playerCharacters({
      from: r.players.id,
      to: r.playerCharacters.playerId
    }),
    weapons: r.many.playerWeapons({
      from: r.players.id,
      to: r.playerWeapons.playerId
    })
  },
  playerCharacters: {
    player: r.one.players({
      from: r.playerCharacters.playerId,
      to: r.players.id,
      optional: false
    }),
    character: r.one.characters({
      from: r.playerCharacters.characterId,
      to: r.characters.id,
      optional: false
    })
  },
  playerWeapons: {
    player: r.one.players({
      from: r.playerWeapons.playerId,
      to: r.players.id,
      optional: false
    }),
    weapon: r.one.weapons({
      from: r.playerWeapons.weaponId,
      to: r.weapons.id,
      optional: false
    })
  },
  matches: {
    team1: r.one.teams({
      from: r.matches.team1Id,
      to: r.teams.id,
      optional: false
    }),
    team2: r.one.teams({
      from: r.matches.team2Id,
      to: r.teams.id,
      optional: false
    }),
    referee: r.one.users({
      from: r.matches.refereeUserId,
      to: r.users.id
    })
  }
}))
