'use client'

import { sampleSite } from '@/lib/site-mode'

import { useState } from 'react'
import Link from 'next/link'
import { formatDays, formatPriceRange, scopes, siteCopy, type Scope } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, textLink } from './action-button'
import { asOptions, Choices } from './choices'
import { useQuoteLinks, useQuoteQuery } from './quote-links'
import { missingPrice } from './similar-result'
import { SizeField } from './size-field'
import { useContent } from './use-content'
import { conditionQuery, useSimilar } from './use-similar'
import { WorkRow } from './work-row'

const scopeOptions: { value: Scope; label: string }[] = scopes.map((value) => ({
  value,
  label: siteCopy.scopes[value],
}))

/** 첫 화면에서 고른 조건을 이어받아, 금액이 나온 현장까지 크게 보여 준다. */
export function SimilarFinder({ home = false }: { home?: boolean }) {
  const { selected, reference } = useQuoteLinks()
  const { price } = useContent()
  const [space, setSpace] = useState<string>(selected.space ?? siteCopy.spaces[0])
  const [size, setSize] = useState<number | null>(selected.size ?? (selected.space ? null : 18))
  const [scope, setScope] = useState<Scope>(selected.scope ?? 'all')
  const [edited, setEdited] = useState(false)
  const condition = { space, size, scope }
  const query = conditionQuery(condition, reference)
  useQuoteQuery(edited || selected.space ? query : '')
  const found = useSimilar(condition)
  const { similar, form } = siteCopy
  return (
    <section className="px-(--gutter)">
      <div className="grid gap-8 bg-cement p-5 min-[600px]:p-7 pc:grid-cols-[380px_minmax(0,1fr)] pc:gap-10 pc:p-9">
        <div>
          <h2 className="heading-section">{similar.title}</h2>
          <Choices
            label={form.space}
            options={asOptions(siteCopy.spaces)}
            value={space}
            onChange={(value) => {
              setEdited(true)
              setSpace(value)
            }}
            className="mt-4 grid grid-cols-4 gap-1.5"
            chipClassName="px-0"
          />
          <SizeField
            value={size}
            onChange={(value) => {
              setEdited(true)
              setSize(value)
            }}
            className="mt-1.5"
          />
          <Choices
            label="공사 범위"
            options={scopeOptions}
            value={scope}
            onChange={(value) => {
              setEdited(true)
              setScope(value)
            }}
            className="mt-1.5 grid grid-cols-3 gap-1.5"
            chipClassName="px-0"
          />
          <Link href={`/contact${query}`} className={cn(actionButton(), 'mt-5 w-full')}>
            {similar.action}
          </Link>
          {home ? (
            <Link href={`/price${query}#cost-table`} className={cn(textLink, 'mt-2')}>
              업종별 공사비 표 보기
            </Link>
          ) : null}
        </div>
        <div aria-live="polite">
          {found ? (
            <>
              <p className="figures copy text-soft-foreground">
                {sampleSite && '예시 견적 · '}
                {found.sameSpaces
                  ? `비슷한 현장 ${found.works.length}곳의 공사비와 기간`
                  : similar.otherSpaces}
              </p>
              <p className="figures mt-0.5 flex flex-wrap items-baseline gap-x-4">
                <strong className="text-[30px] leading-tight font-[650] tracking-[-0.035em] pc:text-[40px]">
                  {formatPriceRange(found.price)}
                </strong>
                <span className="text-[20px] font-[550] pc:text-[24px]">{formatDays(found.days)}</span>
              </p>
              <p className="copy-small mt-1.5 text-muted-foreground">
                {[price.basis, similar.note].filter(Boolean).join(' · ')}
              </p>
              <div className="mt-5 border-t border-foreground">
                {found.works.map((work) => (
                  <WorkRow key={work.id} work={work} query={query} />
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="heading-section">{missingPrice(condition)}</p>
              <p className="copy mt-2 text-soft-foreground">{similar.photo}</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
