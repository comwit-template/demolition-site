'use client'

import { siteCopy } from '@/lib/site'
import { PageHead } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHead title={siteCopy.nav.works}>
        업종과 평수별로 철거 전후와 공사비를 비교할 수 있습니다. 공사비는 {siteCopy.work.priceNote} 기준입니다.
      </PageHead>
      <section className="px-(--gutter) pb-20 pc:pb-28">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
