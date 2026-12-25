'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { IncludedTable, textLink } from '@/services/app/_components'

export function Included() {
  return (
    <section className="grid gap-7 bg-cement px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <div>
        <h2 className="heading-section">견적서에는 이렇게 적어요</h2>
        <p className="copy mt-2.5 text-soft-foreground">
          따로 정하는 것은 현장을 본 날 말씀드리고, 견적서에도 나눠 적어요.
        </p>
        <Link href="/price" className={`${textLink} mt-2`}>
          {siteCopy.nav.price}
          <ArrowRightIcon />
        </Link>
      </div>
      <IncludedTable />
    </section>
  )
}
