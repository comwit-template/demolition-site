'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { textLink, useQuoteLinks, WorkCard } from '@/services/app/_components'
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
    <section className="px-(--gutter) pt-10 pb-12 pc:pt-14 pc:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-x-4 border-t border-foreground pt-3">
        <h2 className="heading-section">다른 현장 사례</h2>
        <Link href={links.resolve('/works')} className={`${textLink} figures`}>
          업종·평수별 보기 ({total})
          <ArrowRightIcon />
        </Link>
      </div>
      <div className="mt-4 grid gap-x-5 gap-y-8 min-[600px]:grid-cols-3 pc:mt-5">
        {others.slice(0, 3).map((item) => (
          <WorkCard key={item.id} work={item} />
        ))}
      </div>
    </section>
  )
}
