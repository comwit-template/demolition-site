'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { textLink, useQuoteLinks, WorkRow } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'

export function Works() {
  const links = useQuoteLinks()
  const work = useWork((state) => ({
    list: state.list.suspend({ space: null, band: null, page: 1, limit: 4 }),
    featured: state.featured.suspend(),
  }))
  const { items, total } = work.list.data
  const others = items.filter((item) => item.id !== work.featured.data?.id)
  if (!others.length) return null
  return (
    <section className="px-(--gutter) pt-7 pb-12 pc:pt-10 pc:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-foreground pt-3">
        <h2 className="heading-section">다른 현장 사례</h2>
        <Link href={links.resolve('/works')} className={`${textLink} figures`}>
          업종·평수별 보기 ({total})
          <ArrowRightIcon />
        </Link>
      </div>
      <div className="mt-2 border-t border-border">
        {others.slice(0, 3).map((item) => (
          <WorkRow key={item.id} work={item} query={links.query} labelPrice />
        ))}
      </div>
    </section>
  )
}
