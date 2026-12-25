'use client'

import { siteCopy } from '@/lib/site'
import { PageHead } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHead title={siteCopy.nav.works}>
        업종과 평수를 고르면 우리 가게와 비슷한 곳만 볼 수 있어요. 금액은 {siteCopy.work.priceNote}이에요.
      </PageHead>
      <section className="px-(--gutter) pb-20 pc:pb-28">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
