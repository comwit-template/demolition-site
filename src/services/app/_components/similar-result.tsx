'use client'

import { sampleSite } from '@/lib/site-mode'

import {
  formatDays,
  formatPrice,
  formatPriceRange,
  formatSize,
  siteCopy,
  type Condition,
  type Similar,
} from '@/lib/site'
import { useContent } from './use-content'

/** 비슷한 현장의 금액과 기간, 그리고 어느 현장에서 나온 값인지. */
export function SimilarResult({
  found,
  condition,
  className,
}: {
  found: Similar | null
  condition: Condition
  className?: string
}) {
  const { price } = useContent()
  if (!price.showSimilar) return null
  const { similar } = siteCopy
  if (!found)
    return (
      <div className={className} aria-live="polite">
        <p className="heading-item">{missingPrice(condition)}</p>
        <p className="copy-small mt-1 text-balance text-muted-foreground">{similar.photo}</p>
      </div>
    )
  return (
    <div className={className} aria-live="polite">
      <p className="figures copy-small text-soft-foreground">
        {sampleSite && '예시 견적 · '}
        {found.sameSpaces ? `비슷한 현장 ${found.works.length}곳의 공사비와 기간` : similar.otherSpaces}
      </p>
      <p className="figures mt-0.5 flex flex-wrap items-baseline gap-x-2.5">
        <strong className="text-[26px] leading-tight font-[650] tracking-[-0.035em]">
          {formatPriceRange(found.price)}
        </strong>
        <span className="text-[17px] font-[550]">{formatDays(found.days)}</span>
      </p>
      <p className="copy-small mt-1 text-balance text-muted-foreground">
        {[price.basis, similar.note].filter(Boolean).join(' · ')}
      </p>
      <ul className="mt-3 divide-y divide-border border-t border-border" data-part="from">
        {found.works.map((work) => (
          <li key={work.id} className="figures flex justify-between gap-2 py-2 text-[14px]">
            <span>
              {work.space} · {formatSize(work.size)} · {work.days}일
            </span>
            <strong>{formatPrice(work.price)}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function missingPrice({ space, size, scope }: Condition) {
  if (scope === 'part') return siteCopy.similar.partial
  if (!space || !size) return siteCopy.similar.missing
  return siteCopy.similar.none
}
