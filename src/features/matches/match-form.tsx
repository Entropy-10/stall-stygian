"use client"

import { revalidateLogic } from "@tanstack/react-form"
import { toast } from "sonner"

import { useAppForm } from "@/components/form"
import { Button } from "@/components/ui/button"
import { DialogClose, DialogFooter } from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"

import { upsertMatch } from "./actions"
import { MatchFormSchema } from "./match-form-schema"
import { useMatchOptions } from "./match-options"
import type { MatchFormValues } from "./match-form-schema"
import type { MatchList } from "./queries"

type Match = MatchList[number]

function toFormValues(match?: Match): MatchFormValues {
  return {
    name: match?.name ?? "",
    team1: match?.team1Id ?? "",
    team2: match?.team2Id ?? "",
    referee: match?.refereeId ?? "",
    startDate: match?.startsAt ?? null
  }
}

interface MatchFormProps {
  match?: Match
  onSuccess: () => void
}

export function MatchForm({ match, onSuccess }: MatchFormProps) {
  const { teams, staff } = useMatchOptions()
  const submitLabel = match
    ? { idle: "Save Changes", pending: "Saving..." }
    : { idle: "Create Match", pending: "Creating..." }

  const form = useAppForm({
    defaultValues: toFormValues(match),
    validationLogic: revalidateLogic(),
    validators: { onDynamic: MatchFormSchema },
    onSubmit: async ({ value }) => {
      const result = await upsertMatch(value, match?.id)
      if (result?.error) {
        toast.error(result.error)
        return
      }

      toast.success(match ? "Match updated" : "Match created")
      onSuccess()
    }
  })

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      <FieldGroup>
        <form.AppField name="name">
          {(field) => <field.TextField>Match Name</field.TextField>}
        </form.AppField>

        <div className="grid gap-4 sm:grid-cols-2">
          <form.AppField name="team1">
            {(field) => (
              <field.SelectField
                items={teams.map((team) => ({
                  label: team.name,
                  value: team.id
                }))}
              >
                Team 1
              </field.SelectField>
            )}
          </form.AppField>

          <form.AppField name="team2">
            {(field) => (
              <field.SelectField
                items={teams.map((team) => ({
                  label: team.name,
                  value: team.id
                }))}
              >
                Team 2
              </field.SelectField>
            )}
          </form.AppField>
        </div>

        <form.AppField name="startDate">
          {(field) => <field.DateTimeField>Date</field.DateTimeField>}
        </form.AppField>

        <form.AppField name="referee">
          {(field) => (
            <field.SelectField
              items={[
                { label: "Unassigned", value: "" },
                ...staff.map((staff) => ({
                  label: staff.name,
                  value: staff.id
                }))
              ]}
            >
              Referee
            </field.SelectField>
          )}
        </form.AppField>
      </FieldGroup>

      <DialogFooter className="flex w-full sm:justify-between">
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
        >
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" disabled={!canSubmit}>
              {isSubmitting ? submitLabel.pending : submitLabel.idle}
            </Button>
          )}
        </form.Subscribe>
      </DialogFooter>
    </form>
  )
}
