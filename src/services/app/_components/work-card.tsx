'use client'

import { sampleSite } from '@/lib/site-mode'

import { useQuoteLinks } from './quote-links'

import Link from 'next/link'
import { formatPrice, siteCopy, workLine, type WorkBrief } from '@/lib/site'
import { SplitPhoto } from './split-photo'

export function WorkCard({ work, query }: { work: WorkBrief; query?: string }) {
  const links = useQuoteLinks()
  return (
    <Link href={`/works/${work.id}${query ?? links.query}`} className="group block">
      <SplitPhoto work={work} />
      <p className="figures mt-3 text-[14px] text-muted-foreground">
        {workLine(work)} · {siteCopy.scopes[work.scope]}
      </p>
      <h3 className="mt-0.5 text-[16px] leading-snug font-[650] tracking-[-0.02em] underline-offset-4 group-hover:underline pc:text-[18px]">
        {work.title}
      </h3>
      <p className="figures mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[14px] text-muted-foreground pc:text-[15px]">
        <span>
          {work.area} · {work.days}일
        </span>
        {work.price === null ? null : (
          <strong className="font-[650] text-foreground">
            {sampleSite ? '예시 견적 ' : ''}
            {formatPrice(work.price)}
          </strong>
        )}
      </p>
    </Link>
  )
}
