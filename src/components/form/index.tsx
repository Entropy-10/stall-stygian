import { createFormHook } from "@tanstack/react-form"

import { fieldContext, formContext } from "./context"
import { DateTimeField } from "./date-time-field"
import { SelectField } from "./select-field"
import { TextField } from "./text-field"

export const { useAppForm } = createFormHook({
  fieldComponents: {
    TextField,
    SelectField,
    DateTimeField
  },
  fieldContext,
  formComponents: {},
  formContext
})
