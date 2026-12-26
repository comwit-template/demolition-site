'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { formatPrice, siteCopy, workLine, type WorkBrief } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'

export function WorkRow({
  work,
  query,
  labelPrice,
}: {
  work: WorkBrief
  query: string
  labelPrice?: boolean
}) {
  return (
    <Link
      href={`/works/${work.id}${query}`}
      className="group figures grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 border-b border-border py-4 pc:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto_auto] pc:gap-x-5"
    >
      <span className="text-[14px] text-soft-foreground pc:text-[16px]">
        {workLine(work)} · {siteCopy.scopes[work.scope]}
      </span>
      <span className="text-[16px] font-[600] underline-offset-4 group-hover:underline max-pc:row-start-2 pc:text-[18px]">
        {work.title}
      </span>
      <span className="text-right text-[15px] max-pc:col-start-2 max-pc:row-start-1">{work.days}일</span>
      <span className="flex items-center justify-end max-pc:col-start-2 max-pc:row-start-2 gap-2 text-[16px] font-[650]">
        {work.price !== null ? (
          <span>
            {sampleSite && labelPrice ? (
              <span className="text-[13px] font-[450] text-soft-foreground">예시 견적 </span>
            ) : null}
            {formatPrice(work.price)}
          </span>
        ) : null}
        <ArrowRightIcon className="size-4" />
      </span>
    </Link>
  )
}
