'use client'

import { siteCopy, type SizeBand, type WorkFilter } from '@/lib/site'
import { asOptions, Choices } from '@/services/app/_components'

const ALL = 'all'
const spaces = [{ value: ALL, label: '전체' }, ...asOptions<string>(siteCopy.spaces)]
const bands = [
  { value: ALL, label: '모든 평수' },
  ...Object.entries(siteCopy.sizeBands).map(([value, { label }]) => ({ value, label })),
]
const row = 'max-pc:-mx-(--gutter) max-pc:flex-nowrap max-pc:overflow-x-auto max-pc:px-(--gutter) max-pc:[scrollbar-width:none]'
const chip = 'shrink-0'

export function WorkFilters({
  filter,
  total,
  onChange,
}: {
  filter: WorkFilter
  total: number
  onChange(change: Partial<WorkFilter>): void
}) {
  return (
    <div className="grid gap-2.5 border-y border-border py-4 pc:grid-cols-[1fr_auto] pc:items-end">
      <div className="grid min-w-0 gap-2.5">
        <Choices
          label={siteCopy.form.space}
          options={spaces}
          value={filter.space ?? ALL}
          onChange={(value) => onChange({ space: value === ALL ? null : value })}
          className={row}
          chipClassName={chip}
        />
        <Choices
          label={siteCopy.work.size}
          options={bands}
          value={filter.band ?? ALL}
          onChange={(value) => onChange({ band: value === ALL ? null : (value as SizeBand) })}
          className={row}
          chipClassName={chip}
        />
      </div>
      <p className="figures text-[15px] font-[600] pc:pb-2.5" aria-live="polite">
        {total}곳
      </p>
    </div>
  )
}
