import { useState } from "react"
import type { ReactNode } from "react"

import { useSelector } from "@tanstack/react-form"
import { format, isValid, parse } from "date-fns"
import { CalendarIcon, Clock2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover"
import { DATE_FORMAT, utc } from "@/utils/dates"

import { useFieldContext } from "./context"

function withTime(date: Date, time: string) {
  const timed = parse(time, "HH:mm", date, { in: utc })
  return new Date(isValid(timed) ? timed : date)
}

interface DateTimeFieldProps {
  children: ReactNode
}

export function DateTimeField({ children }: DateTimeFieldProps) {
  const field = useFieldContext<Date | null>()
  const meta = useSelector(field.store, (state) => state.meta)
  const [open, setOpen] = useState(false)
  const { value } = field.state
  const [pendingTime, setPendingTime] = useState(() =>
    value ? format(value, "HH:mm", { in: utc }) : ""
  )
  const time = value ? format(value, "HH:mm", { in: utc }) : pendingTime

  return (
    <div className="grid grid-cols-2 gap-4">
      <Field
        dirty={meta.isDirty}
        invalid={!meta.isValid}
        name={field.name}
        touched={meta.isTouched}
      >
        <FieldLabel htmlFor={field.name}>{children}</FieldLabel>

        <Popover onOpenChange={setOpen} open={open}>
          <PopoverTrigger
            render={
              <Button
                id={field.name}
                aria-invalid={!meta.isValid}
                variant="outline"
                className="justify-between font-normal"
              >
                {value
                  ? format(value, DATE_FORMAT, { in: utc })
                  : "Pick a date"}
                <CalendarIcon className="text-muted-foreground" />
              </Button>
            }
          />

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              timeZone="UTC"
              selected={value ?? undefined}
              onSelect={(date) => {
                field.handleChange(date ? withTime(date, time) : null)
                setOpen(false)
              }}
            />
          </PopoverContent>
        </Popover>

        <FieldError errors={meta.errors} match={!meta.isValid} />
      </Field>

      <Field invalid={!meta.isValid}>
        <FieldLabel htmlFor={`${field.name}-time`}>Time (UTC)</FieldLabel>

        <InputGroup>
          <InputGroupInput
            id={`${field.name}-time`}
            aria-invalid={!meta.isValid}
            type="time"
            onBlur={field.handleBlur}
            onChange={(e) => {
              setPendingTime(e.target.value)
              if (value) field.handleChange(withTime(value, e.target.value))
            }}
            value={time}
            className="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
          />
          <InputGroupAddon>
            <Clock2Icon className="text-muted-foreground" />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </div>
  )
}
