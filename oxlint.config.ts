import { defineConfig } from "oxlint"
import core from "ultracite/oxlint/core"
import drizzle from "ultracite/oxlint/drizzle"
import next from "ultracite/oxlint/next"
import react from "ultracite/oxlint/react"

export default defineConfig({
  env: core.env,
  extends: [core, react, next, drizzle],
  ignorePatterns: core.ignorePatterns,
  rules: {
    "eslint/no-shadow": "off",
    "react/jsx-no-constructed-context-values": "off",
    "eslint/curly": "off",
    "eslint/func-style": "off",
    "eslint/no-inline-comments": "off",
    "eslint/no-plusplus": ["error", { allowForLoopAfterthoughts: true }],
    "eslint/require-await": "off",
    "eslint/sort-keys": "off",
    "oxc/no-barrel-file": "off",
    "promise/prefer-await-to-then": "off",
    "promise/spec-only": "off",
    "react/function-component-definition": "off",
    "typescript/strict-boolean-expressions": "off",
    "unicorn/no-abusive-eslint-disable": "off",
    "unicorn/no-await-expression-member": "off"
  }
})
