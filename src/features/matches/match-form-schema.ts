import * as v from "valibot"

export const MatchFormSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.trim(), v.nonEmpty("Enter a match name")),
    team1: v.pipe(v.string(), v.nonEmpty("Pick Team 1")),
    team2: v.pipe(v.string(), v.nonEmpty("Pick Team 2")),
    referee: v.pipe(
      v.string(),
      v.transform((referee) => referee || null)
    ),
    startDate: v.date("Pick a start date")
  }),
  v.forward(
    v.partialCheck(
      [["team1"], ["team2"]],
      (input) => input.team1 !== input.team2,
      "Team 1 and Team 2 must be different"
    ),
    ["team2"]
  )
)

export interface MatchFormValues {
  name: string
  team1: string
  team2: string
  referee: string
  startDate: Date | null
}
