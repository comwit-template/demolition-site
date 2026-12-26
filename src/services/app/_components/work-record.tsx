'use client'

import { sampleSite } from '@/lib/site-mode'

import { formatFloor, formatPrice, formatSize, siteCopy, type WorkView } from '@/lib/site'
import { useContent } from './use-content'

/** 대표 사례와 상세에 같은 작업 내역과 비용 기준을 쓴다. */
export function WorkRecord({ work, featured = false }: { work: WorkView; featured?: boolean }) {
  const { price } = useContent()
  const Heading = featured ? 'h2' : 'h1'
  const rows: [string, string | false][] = [
    [work.scope === 'restore' ? '작업 항목' : '철거 항목', work.tasks.join(', ')],
    ['보존 항목', work.kept.join(', ')],
    ['포함 항목', work.price !== null && work.costIncludes],
    ['별도 비용', work.price !== null && work.costExtras],
  ]
  return (
    <div>
      <p className="figures text-[15px] font-[550] text-soft-foreground">
        {[work.area, work.space, formatFloor(work), siteCopy.scopes[work.scope]].filter(Boolean).join(' · ')}
      </p>
      <Heading className="mt-1 text-[25px] leading-tight font-[700] tracking-[-0.035em] pc:text-[30px]">
        {work.title}
      </Heading>
      <dl className="figures mt-4 flex flex-wrap gap-x-6 gap-y-3 border-y border-border py-3 pc:mt-6 pc:gap-x-9 pc:py-4">
        {[
          ['면적', formatSize(work.size)],
          ['작업 기간', work.days + '일'],
          [sampleSite ? '예시 견적' : '공사비', work.price === null ? null : formatPrice(work.price)],
        ].map(
          ([label, value]) =>
            value && (
              <div key={value}>
                <dt className="text-[14px] text-muted-foreground">{label}</dt>
                <dd className="text-[23px] font-[650] tracking-[-0.03em] pc:text-[27px]">{value}</dd>
              </div>
            ),
        )}
      </dl>
      {work.price !== null && price.basis ? (
        <p className="copy-small mt-2 text-muted-foreground">{price.basis}</p>
      ) : null}
      <dl className="mt-4 grid gap-y-2 text-[15px] leading-relaxed pc:mt-6 pc:text-[16px]">
        {rows.map(
          ([label, value]) =>
            value && (
              <div key={label} className="grid grid-cols-[4.5em_minmax(0,1fr)] gap-2">
                <dt className="font-[600]">{label}</dt>
                <dd className="text-soft-foreground">{value}</dd>
              </div>
            ),
        )}
      </dl>
    </div>
  )
}
