'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { IncludedTable, textLink, useContent, useQuoteLinks } from '@/services/app/_components'

export function Included() {
  const linksTo = useQuoteLinks()
  const { price } = useContent()
  if (!price.included.length && !price.excluded.length) return null
  return (
    <section className="grid gap-7 px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <div>
        <h2 className="heading-section">철거 견적 항목</h2>
        <Link href={linksTo.price} className={`${textLink} mt-2`}>
          {siteCopy.nav.price}
          <ArrowRightIcon />
        </Link>
      </div>
      <IncludedTable />
    </section>
  )
}
