import { defineConfig } from "oxfmt"
import ultracite from "ultracite/oxfmt"

export default defineConfig({
  ...ultracite,
  objectWrap: "preserve",
  semi: false,
  sortImports: {
    customGroups: [
      {
        elementNamePattern: ["next", "next/*"],
        groupName: "value-next",
        modifiers: ["value"]
      },
      {
        elementNamePattern: ["next", "next/*"],
        groupName: "type-next",
        modifiers: ["type"]
      },
      {
        elementNamePattern: ["react", "react/*"],
        groupName: "value-react",
        modifiers: ["value"]
      },
      {
        elementNamePattern: ["react", "react/*"],
        groupName: "type-react",
        modifiers: ["type"]
      },
      {
        elementNamePattern: ["@/**/*"],
        groupName: "app"
      }
    ],
    groups: [
      ["side_effect", "side_effect_style"],
      { newlinesBetween: true },
      "value-builtin",
      { newlinesBetween: true },
      ["value-next", "value-react"],
      ["type-next", "type-react"],
      { newlinesBetween: true },
      "value-external",
      "type-external",
      { newlinesBetween: true },
      "app",
      { newlinesBetween: true },
      ["value-internal", "value-parent", "value-sibling", "value-index"],
      ["type-internal", "type-parent", "type-sibling", "type-index"],
      { newlinesBetween: true },
      "unknown"
    ],
    newlinesBetween: false,
    sortSideEffects: true
  },
  sortTailwindcss: {
    functions: ["clsx", "cva", "cn"]
  },
  trailingComma: "none"
})
