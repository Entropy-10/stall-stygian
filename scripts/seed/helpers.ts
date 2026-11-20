import * as v from "valibot"

export function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replaceAll(/['’]/gu, "")
    .replaceAll(/[^a-z0-9]+/gu, "-")
    .replaceAll(/^-|-$/gu, "")
}

const stringNumber = v.pipe(v.string(), v.transform(Number), v.minValue(0))

const characterCostRowSchema = v.object({
  character: v.pipe(v.string(), v.minLength(1)),
  c0: stringNumber,
  c1: stringNumber,
  c2: stringNumber,
  c3: stringNumber,
  c4: stringNumber,
  c5: stringNumber,
  c6: stringNumber
})

export function parseCharacterCostsRow(row: Record<string, unknown>) {
  const result = v.safeParse(characterCostRowSchema, row)
  return result.success ? result.output : null
}
