'use client'

import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { formatPhone, inquirySchema, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { signButton } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices, choice } from './choices'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'

const { form, consent, work } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['area', 'space', 'size', 'timing', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'h-14 rounded-[3px] border-[1.5px] border-sign/45 bg-white px-4 text-[18px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field = 'gap-3! [&_label]:text-[18px] [&_label]:font-extrabold [&_p]:text-[15px] [&_p]:font-semibold'

export function ContactForm() {
  const wanted = useSearchParams().get('space')
  const [area, setArea] = useState('')
  const [space, setSpace] = useState<string>(
    form.space.options.find((option) => option === wanted) ?? '',
  )
  const [size, setSize] = useState('')
  const [sizeUnknown, setSizeUnknown] = useState(false)
  const [timing, setTiming] = useState('')
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      area,
      space,
      size: sizeUnknown ? null : size ? Number(size) : undefined,
      timing,
      phone,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid max-w-[820px] gap-10">
      <div id="field-area">
        <TextField label={form.area.label} error={errors.area} className={field}>
          <Input
            className={inputLook}
            value={area}
            placeholder={form.area.placeholder}
            autoComplete="address-level2"
            onChange={(event) => {
              setArea(event.target.value)
              clear('area')
            }}
          />
        </TextField>
      </div>

      <FieldGroup name="space" label={form.space.label} error={errors.space}>
        <Choices
          options={form.space.options}
          value={space}
          onChange={(value) => {
            setSpace(value)
            clear('space')
          }}
        />
      </FieldGroup>

      <FieldGroup name="size" label={form.size.label} error={errors.size}>
        <div className="flex gap-2">
          <Input
            aria-label={form.size.label}
            aria-invalid={errors.size ? true : undefined}
            className={cn(inputLook, 'w-[150px]')}
            value={sizeUnknown ? '' : size}
            inputMode="numeric"
            placeholder={work.sizeUnit}
            onChange={(event) => {
              setSize(event.target.value.replace(/\D/g, '').slice(0, 4))
              setSizeUnknown(false)
              clear('size')
            }}
          />
          <Button
            variant="plain"
            size="none"
            aria-pressed={sizeUnknown}
            className={choice}
            onClick={() => {
              setSizeUnknown(!sizeUnknown)
              clear('size')
            }}
          >
            {form.size.unknown}
          </Button>
        </div>
      </FieldGroup>

      <FieldGroup name="timing" label={form.timing.label} error={errors.timing}>
        <Choices
          options={form.timing.options}
          value={timing}
          onChange={(value) => {
            setTiming(value)
            clear('timing')
          }}
        />
      </FieldGroup>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-phone">
        <TextField label={form.phone.label} error={errors.phone} className={field}>
          <Input
            type="tel"
            className={inputLook}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => {
              setPhone(formatPhone(event.target.value))
              clear('phone')
            }}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t-[3px] border-sign pt-5">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[18px] font-extrabold">
          <Checkbox
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              clear('agreed')
            }}
            className="size-6 border-sign/60 bg-white"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-semibold text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-[#4c4c47]">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[15px] text-[#4c4c47]">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] font-bold text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-3 text-[16px] font-semibold">
            견본 홈페이지예요. 문의는 이 브라우저에만 남고 실제로 접수되지 않아요.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(signButton({ tone: 'sign' }), 'h-16 w-full text-[20px]')}
        >
          {inquiry.isSending ? '보내는 중…' : '견적 문의 보내기'}
        </Button>
      </div>
    </form>
  )
}
