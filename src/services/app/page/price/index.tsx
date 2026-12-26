'use client'

import { siteCopy } from '@/lib/site'
import { IncludedTable, PageHead, SimilarFinder, useContent } from '@/services/app/_components'
import { PriceTable } from './price-table'

export default function PricePage() {
  const { price } = useContent()
  return (
    <>
      <PageHead title={siteCopy.nav.price} />
      {price.showSimilar ? <SimilarFinder /> : null}
      {price.factors.length ? (
        <section className="px-(--gutter) py-14 pc:py-20">
          <h2 className="heading-section">공사비에 영향을 주는 조건</h2>
          <dl className="mt-5 grid gap-x-10 border-t border-foreground min-[600px]:grid-cols-2 pc:mt-7 pc:grid-cols-3">
            {price.factors.map(({ title, body }) => (
              <div key={title} className="border-b border-border py-5">
                <dt className="heading-item">{title}</dt>
                <dd className="copy mt-1 text-[16px]! text-soft-foreground">{body}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {price.included.length || price.excluded.length ? (
        <section id="cost-terms" className="bg-cement px-(--gutter) py-14 pc:py-20">
          <IncludedTable />
        </section>
      ) : null}
      <PriceTable />
    </>
  )
}
