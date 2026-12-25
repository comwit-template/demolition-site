'use client'

import { inquirySpaces, scopes, siteCopy } from '@/lib/site'
import { asOptions, Choices, SizeField } from '@/services/app/_components'
import { asksElevator, type StepProps } from './draft'
import { Question } from './question'

const { form } = siteCopy
const scopeOptions = scopes.map((value) => ({ value, label: siteCopy.scopes[value] }))

export function StepSpace({ draft, errors, onChange }: StepProps) {
  return (
    <>
      <Question name="space" label={form.space} error={errors.space}>
        <Choices
          label={form.space}
          options={asOptions<string>(inquirySpaces)}
          value={draft.space}
          onChange={(space) => onChange({ space })}
        />
      </Question>
      <Question name="size" label={form.size.label} error={errors.size}>
        <div className="flex flex-wrap gap-2">
          <SizeField
            value={draft.sizeUnknown ? null : draft.size}
            onChange={(size) => onChange({ size, sizeUnknown: false })}
            invalid={Boolean(errors.size)}
            className="w-[220px]"
          />
          <Choices
            label="평수를 모를 때"
            options={asOptions([form.size.unknown])}
            value={draft.sizeUnknown ? form.size.unknown : null}
            onChange={() => onChange({ sizeUnknown: !draft.sizeUnknown })}
            chipClassName="h-12"
          />
        </div>
      </Question>
      <Question name="scope" label={form.scope} error={errors.scope}>
        <Choices
          label={form.scope}
          options={scopeOptions}
          value={draft.scope}
          onChange={(scope) => onChange({ scope })}
        />
      </Question>
      <Question name="floor" label={form.floor.label} error={errors.floor}>
        <Choices
          label={form.floor.label}
          options={asOptions<string>(form.floor.options)}
          value={draft.floor}
          onChange={(floor) => onChange({ floor })}
        />
      </Question>
      {asksElevator(draft.floor) ? (
        <Question name="elevator" label={form.elevator.label} error={errors.elevator}>
          <Choices
            label={form.elevator.label}
            options={asOptions<string>(form.elevator.options)}
            value={draft.elevator}
            onChange={(elevator) => onChange({ elevator })}
          />
        </Question>
      ) : null}
    </>
  )
}
