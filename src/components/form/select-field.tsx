import type { ReactNode } from "react"

import { useSelector } from "@tanstack/react-form"

import { Field, FieldLabel, FieldError } from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"

import { useFieldContext } from "./context"

interface Item {
  label: string
  value: string
}

interface SelectFieldProps {
  children: ReactNode
  items: Item[]
}

export function SelectField({ children, items, ...props }: SelectFieldProps) {
  const field = useFieldContext<string>()
  const meta = useSelector(field.store, (state) => state.meta)

  return (
    <Field
      dirty={meta.isDirty}
      invalid={!field.state.meta.isValid}
      name={field.name}
      touched={meta.isTouched}
    >
      <FieldLabel htmlFor={field.name}>{children}</FieldLabel>

      <Select
        id={field.name}
        items={items}
        onValueChange={(value) => field.handleChange(value ?? "")}
        value={field.state.value}
        {...props}
      >
        <SelectTrigger onBlur={field.handleBlur}>
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <FieldError errors={meta.errors} match={!meta.isValid} />
    </Field>
  )
}
