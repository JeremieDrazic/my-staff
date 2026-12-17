import { Field } from '@base-ui/react'

export function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Field.Root>
      <Field.Label>{label}</Field.Label>
      {children}
    </Field.Root>
  )
}
