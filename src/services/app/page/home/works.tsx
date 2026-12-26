'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { textLink, WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'

export function Works() {
  const work = useWork((state) => ({
    list: state.list.suspend({ space: null, band: null, page: 1, limit: 8 }),
  }))
  const { items, total } = work.list.data
  if (!items.length) return null
  return (
    <section className="px-(--gutter) pt-9 pb-16 pc:pt-12 pc:pb-24">
      <div className="flex items-center justify-between gap-4">
        <h2 className="heading-section">철거 사례</h2>
        <Link href="/works" className={`${textLink} figures`}>
          {total}곳 모두 보기
          <ArrowRightIcon />
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 pc:mt-5 pc:grid-cols-4 pc:gap-x-5 pc:gap-y-11">
        {items.map((item) => (
          <WorkCard key={item.id} work={item} />
        ))}
      </div>
    </section>
  )
}
