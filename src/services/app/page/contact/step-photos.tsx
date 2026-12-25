'use client'

import { useState } from 'react'
import { Input } from '@/lib/components/ui/input'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { asOptions, Choices } from '@/services/app/_components'
import type { StepProps } from './draft'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { inputLook, Question } from './question'

const { form } = siteCopy
/** 한국 시간의 오늘. YYYY-MM-DD */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date())

export function StepPhotos({
  draft,
  errors,
  onChange,
  photos,
  onPhotos,
}: StepProps & { photos: PickedPhoto[]; onPhotos(photos: PickedPhoto[]): void }) {
  const [min] = useState(today)
  return (
    <>
      <Question name="photos" label={form.photos.label} hint={form.photos.hint}>
        <ul className="mb-4 grid max-w-[480px] grid-cols-3 gap-3">
          {form.photos.guides.map(({ image, label }) => (
            <li key={label}>
              <img
                src={image}
                width={480}
                height={360}
                alt=""
                className="aspect-[4/3] w-full bg-cement object-cover"
              />
              <p className="copy-small mt-1.5">{label}</p>
            </li>
          ))}
        </ul>
        <PhotoPicker photos={photos} onChange={onPhotos} />
      </Question>
      <Question name="wantedDate" label={form.date.label} error={errors.wantedDate}>
        <div className="flex flex-wrap gap-2">
          <div className="w-[220px]">
            <Input
              type="date"
              aria-label={form.date.label}
              min={min}
              placeholder="날짜 고르기"
              value={draft.dateUnknown ? '' : draft.wantedDate}
              onChange={(event) => onChange({ wantedDate: event.target.value, dateUnknown: false })}
              className={cn(inputLook, 'w-full')}
            />
          </div>
          <Choices
            label="날짜를 정하지 않았을 때"
            options={asOptions([form.date.unknown])}
            value={draft.dateUnknown ? form.date.unknown : null}
            onChange={() => onChange({ dateUnknown: !draft.dateUnknown })}
            chipClassName="h-12"
          />
        </div>
      </Question>
      <Question name="workHours" label={form.hours.label} error={errors.workHours}>
        <Choices
          label={form.hours.label}
          options={asOptions<string>(form.hours.options)}
          value={draft.workHours}
          onChange={(workHours) => onChange({ workHours })}
        />
      </Question>
      <div className="grid gap-9 min-[600px]:grid-cols-2">
        <Question name="built" label={form.built.label} error={errors.built}>
          <Choices
            label={form.built.label}
            options={asOptions<string>(form.built.options)}
            value={draft.built}
            onChange={(built) => onChange({ built })}
          />
        </Question>
        <Question name="asbestosReport" label={form.asbestos.label} error={errors.asbestosReport}>
          <Choices
            label={form.asbestos.label}
            options={asOptions<string>(form.asbestos.options)}
            value={draft.asbestosReport}
            onChange={(asbestosReport) => onChange({ asbestosReport })}
          />
        </Question>
      </div>
    </>
  )
}
