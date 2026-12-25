'use client'

import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { formatPhone, siteCopy } from '@/lib/site'
import type { StepProps } from './draft'
import { inputLook } from './question'

const { form, consent } = siteCopy
/** 이름과 오류를 고르는 물음(Question)과 같은 크기로 맞춘다. */
const look =
  'gap-3! [&_label]:text-[18px] [&_label]:font-[650] [&_label]:tracking-[-0.02em] [&_p]:text-[15px] [&_p]:font-[600]'

export function StepContact({ draft, errors, onChange }: StepProps) {
  return (
    <>
      <div className="grid gap-9 min-[600px]:grid-cols-2 min-[600px]:gap-6">
        <div id="field-area">
          <TextField label={form.area.label} error={errors.area} className={look}>
            <Input
              className={inputLook}
              value={draft.area}
              placeholder={form.area.placeholder}
              autoComplete="address-level2"
              onChange={(event) => onChange({ area: event.target.value })}
            />
          </TextField>
        </div>
        <div id="field-phone">
          <TextField label={form.phone.label} error={errors.phone} className={look}>
            <Input
              type="tel"
              className={`${inputLook} figures`}
              value={draft.phone}
              placeholder={form.phone.placeholder}
              autoComplete="tel"
              onChange={(event) => onChange({ phone: formatPhone(event.target.value) })}
            />
          </TextField>
        </div>
      </div>
      <div id="field-message">
        <TextField label={form.message.label} error={errors.message} className={look}>
          <Textarea
            className="min-h-28 rounded-[2px] border border-input bg-white px-4 py-3 text-[16px]"
            value={draft.message}
            maxLength={500}
            placeholder={form.message.placeholder}
            onChange={(event) => onChange({ message: event.target.value })}
          />
        </TextField>
      </div>
      <div id="field-agreed" className="border-t border-border pt-5">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[16px] font-[650]">
          <Checkbox
            checked={draft.agreed}
            onCheckedChange={(agreed) => onChange({ agreed })}
            className="size-6 border-input bg-white"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-[600] text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="copy-small mt-2 grid gap-0.5 text-muted-foreground">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="copy-small mt-1.5 text-muted-foreground">{consent.note}</p>
      </div>
    </>
  )
}
