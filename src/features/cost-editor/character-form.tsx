"use client"

import { createContext, use } from "react"

import { useForm } from "@tanstack/react-form-nextjs"
import { toast } from "sonner"
import * as v from "valibot"

import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import type { Character } from "@/db/schema"

import { updateCharacter } from "./actions"

const costSchema = v.pipe(
  v.string(),
  v.trim(),
  v.nonEmpty(),
  v.transform(Number),
  v.number(),
  v.minValue(0)
)

const characterFormSchema = v.object({
  draftable: v.boolean(),
  costs: v.array(costSchema)
})

type CharacterChanges = v.InferOutput<typeof characterFormSchema>

function toFormValues({ draftable, costs }: CharacterChanges) {
  return { draftable, costs: costs.map((cost) => cost.toFixed(2)) }
}

export function useCharacterForm(character: Character) {
  return useForm({
    defaultValues: toFormValues(character),
    validators: { onChange: characterFormSchema },
    onSubmit: async ({ value, formApi }) => {
      const changes = v.parse(characterFormSchema, value)

      const { error } = await updateCharacter({
        id: character.id,
        ...changes
      }).catch(() => ({ error: "Couldn't save character" }))

      if (error) {
        toast.error(error)
        formApi.reset()
        return
      }

      formApi.reset(toFormValues(changes))
    }
  })
}

type CharacterForm = ReturnType<typeof useCharacterForm>

export const CharacterFormContext = createContext<CharacterForm | null>(null)

export const CostsReadOnlyContext = createContext(false)

function useCharacterFormContext() {
  const form = use(CharacterFormContext)
  if (!form) {
    throw new Error("Character fields must be rendered inside a character row")
  }
  return form
}

function saveChanges(form: CharacterForm) {
  if (form.state.isDirty) {
    void form.handleSubmit()
  }
}

function EditableDraftableField() {
  const form = useCharacterFormContext()

  return (
    <form.Field
      name="draftable"
      listeners={{ onChange: () => saveChanges(form) }}
    >
      {(field) => (
        <Switch
          checked={field.state.value}
          onCheckedChange={(checked) => field.handleChange(checked)}
        />
      )}
    </form.Field>
  )
}

export function DraftableField({ value }: { value: boolean }) {
  const readOnly = use(CostsReadOnlyContext)

  if (readOnly) {
    return <Switch checked={value} readOnly={readOnly} />
  }

  return <EditableDraftableField />
}

function EditableCostField({ index }: { index: number }) {
  const form = useCharacterFormContext()

  return (
    <form.Field
      name={`costs[${index}]`}
      listeners={{ onBlur: () => saveChanges(form) }}
    >
      {(field) => (
        <Input
          value={field.state.value}
          onChange={(event) => field.handleChange(event.target.value)}
          onBlur={field.handleBlur}
          aria-invalid={!field.state.meta.isValid}
          inputMode="decimal"
          className="h-9 w-14 rounded-lg px-0 text-center font-mono font-semibold tabular-nums"
        />
      )}
    </form.Field>
  )
}

export function CostField({ index, value }: { index: number; value: number }) {
  const readOnly = use(CostsReadOnlyContext)

  if (readOnly) {
    return (
      <span className="inline-flex h-9 w-14 items-center justify-center font-mono text-sm font-semibold tabular-nums">
        {value.toFixed(2)}
      </span>
    )
  }

  return <EditableCostField index={index} />
}
