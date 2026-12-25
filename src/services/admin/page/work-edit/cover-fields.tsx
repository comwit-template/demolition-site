'use client'

import type { ImageAsset } from '@/lib/image'
import type { PhotoPair, WorkInput } from '@/lib/site'
import { Button } from '@/lib/components/ui/button'
import { PhotoField } from '@/services/admin/_components'

const ROWS = [
  ['wide', 'PC에서 쓰는 가로 사진', 'aspect-[12/7]'],
  ['tall', '휴대폰에서 쓰는 세로 사진', 'aspect-[4/5] max-w-[180px]'],
] as const
const SIDES = [
  ['before', '전'],
  ['after', '후'],
] as const

/** 전과 후를 한 장씩 고르는 동안에는 한쪽이 비어 있을 수 있다. */
export type CoverDraft = Record<'wide' | 'tall', { before: ImageAsset | null; after: ImageAsset | null }>
const EMPTY = { before: null, after: null }
export const toCoverDraft = (cover: WorkInput['cover']): CoverDraft => ({
  wide: cover?.wide ?? EMPTY,
  tall: cover?.tall ?? EMPTY,
})
const whole = ({ before, after }: CoverDraft['wide']): PhotoPair | null =>
  before && after ? { before, after } : null
export function fromCoverDraft(draft: CoverDraft): WorkInput['cover'] {
  const cover = { wide: whole(draft.wide), tall: whole(draft.tall) }
  return cover.wide || cover.tall ? cover : null
}

/** 첫 화면에만 쓰는 사진. 비우면 사례 사진을 자리에 맞춰 쓴다. */
export function CoverFields({
  cover,
  onChange,
}: {
  cover: CoverDraft
  onChange(cover: CoverDraft): void
}) {
  return (
    <div className="space-y-5 border-t border-border pt-5">
      <p className="text-body-sm text-muted-foreground">
        같은 자리에서 찍은 전과 후를 함께 넣어 주세요. 비워 두면 위의 사례 사진을 자리에 맞춰 써요.
      </p>
      {ROWS.map(([key, label, shape]) => (
        <div key={key}>
          <p className="text-label font-semibold">{label}</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {SIDES.map(([side, name]) => (
              <PhotoField
                key={side}
                label={`${label} ${name}`}
                image={cover[key][side]}
                shape={shape}
                onChange={(image) => onChange({ ...cover, [key]: { ...cover[key], [side]: image } })}
              />
            ))}
          </div>
          {cover[key].before || cover[key].after ? (
            <Button variant="ghost" size="sm" className="mt-1" onClick={() => onChange({ ...cover, [key]: EMPTY })}>
              두 장 빼기
            </Button>
          ) : null}
        </div>
      ))}
    </div>
  )
}
