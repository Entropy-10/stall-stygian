import type { ComponentProps, ReactNode } from "react"

import { useSelector } from "@tanstack/react-form"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { useFieldContext } from "./context"

interface TextFieldProps extends ComponentProps<"input"> {
  children: ReactNode
}

export function TextField({ children, ...props }: TextFieldProps) {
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

      <Input
        id={field.name}
        aria-invalid={!meta.isValid}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        value={field.state.value ?? ""}
        {...props}
      />

      <FieldError errors={meta.errors} match={!meta.isValid} />
    </Field>
  )
}
