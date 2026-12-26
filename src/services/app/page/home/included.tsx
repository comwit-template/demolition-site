'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { IncludedTable, textLink, useQuoteLinks } from '@/services/app/_components'

export function Included() {
  const linksTo = useQuoteLinks()
  return (
    <section className="grid gap-7 bg-cement px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <div>
        <h2 className="heading-section">철거 견적 항목</h2>
        <p className="copy mt-2.5 text-soft-foreground">
          현장 확인 후 추가 비용이 필요한 작업을 견적서에 따로 표시합니다.
        </p>
        <Link href={linksTo.price} className={`${textLink} mt-2`}>
          {siteCopy.nav.price}
          <ArrowRightIcon />
        </Link>
      </div>
      <IncludedTable />
    </section>
  )
}
