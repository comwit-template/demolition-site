'use client'

import { sampleSite } from '@/lib/site-mode'

import { formatPriceRange, siteCopy, type InquiryInput } from '@/lib/site'
import { useContent, useSimilar } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { sheetRows } from './draft'

/** 고른 내용을 견적서처럼 모은 한 장. */
export function QuoteSheet({
  input,
  photoCount,
  title,
  extra = [],
}: {
  input: Omit<InquiryInput, 'area' | 'phone' | 'message' | 'agreed'>
  photoCount: number
  title: string
  extra?: (readonly [string, string])[]
}) {
  const { price } = useContent()
  const found = useSimilar(input)
  const work = useWork((state) => ({ briefs: state.briefs.suspend() }))
  const source = work.briefs.data.find((item) => item.id === input.workId)
  const rows = [
    ...(source ? [['참고 사례', source.title] as const] : []),
    ...sheetRows(input),
    ['현장 사진', photoCount ? `${photoCount}장` : '없음'] as const,
    ...extra,
  ]
  return (
    <section className="border border-foreground bg-white p-5 pc:p-6">
      <h2 className="heading-item">{title}</h2>
      <dl className="mt-3 border-t border-foreground">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-5 border-b border-border py-2.5 text-[15px]">
            <dt className="shrink-0 text-muted-foreground">{label}</dt>
            <dd className="figures text-right min-w-0 font-[600] [overflow-wrap:anywhere] whitespace-pre-line">
              {value}
            </dd>
          </div>
        ))}
        {found ? (
          <div className="flex items-baseline justify-between gap-5 pt-3.5">
            <dt className="shrink-0 text-[15px] text-muted-foreground">
              {sampleSite ? '예시 견적' : '사례 공사비'}
            </dt>
            <dd className="figures text-right text-[20px] font-[650]">{formatPriceRange(found.price)}</dd>
          </div>
        ) : null}
      </dl>
      {found ? (
        <p className="copy-small mt-2 text-muted-foreground">
          {[price.basis, siteCopy.similar.note].filter(Boolean).join(' · ')}
        </p>
      ) : null}
    </section>
  )
}
