import { JWT } from "google-auth-library"
import { GoogleSpreadsheet } from "google-spreadsheet"
import { ENV } from "varlock/env"

import { parseCharacterCostsRow } from "./helpers"

if (
  !ENV.GOOGLE_SERVICE_ACCOUNT_EMAIL ||
  !ENV.GOOGLE_PRIVATE_KEY ||
  !ENV.COST_SPREADSHEET_ID ||
  !ENV.COST_SHEET_NAME
) {
  throw new Error("Cannot seed without google auth env vars")
}

const serviceAccountAuth = new JWT({
  email: ENV.GOOGLE_SERVICE_ACCOUNT_EMAIL,
  key: ENV.GOOGLE_PRIVATE_KEY,
  scopes: ["https://www.googleapis.com/auth/spreadsheets"]
})

const doc = new GoogleSpreadsheet(ENV.COST_SPREADSHEET_ID, serviceAccountAuth)
await doc.loadInfo()

const costsSheet = doc.sheetsByTitle[ENV.COST_SHEET_NAME]

export async function getCharacterCosts() {
  const costsRows = await costsSheet.getRows({ limit: 77 })

  const characterCosts = new Map<string, number[]>()

  for (const row of costsRows) {
    const rowValues = row.toObject()
    const parsedRow = parseCharacterCostsRow(rowValues)
    if (!parsedRow) {
      console.log("WARN | failed to parse row", rowValues)
      continue
    }

    characterCosts.set(parsedRow.character, [
      parsedRow.c0,
      parsedRow.c1,
      parsedRow.c2,
      parsedRow.c3,
      parsedRow.c4,
      parsedRow.c5,
      parsedRow.c6
    ])
  }

  return characterCosts
}
