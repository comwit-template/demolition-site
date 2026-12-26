'use client'

import { siteCopy } from '@/lib/site'
import { PageHead, useContent } from '@/services/app/_components'

/** 제목은 바로 그리고, 목록은 자기 자리에서 기다린다. */
export default function WorksPage({ children }: { children: React.ReactNode }) {
  const { price } = useContent()
  return (
    <>
      <PageHead title={siteCopy.nav.works}>{price.basis}</PageHead>
      <section className="px-(--gutter) pb-20 pc:pb-28">{children}</section>
    </>
  )
}
export { WorkList, WorkListSkeleton } from './work-list'
