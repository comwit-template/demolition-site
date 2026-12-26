'use client'

import { siteCopy } from '@/lib/site'
import { PageHead } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHead title={siteCopy.nav.works}>
        공사비 기준 · {siteCopy.work.priceNote}
      </PageHead>
      <section className="px-(--gutter) pb-20 pc:pb-28">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
