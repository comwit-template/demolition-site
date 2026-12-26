'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { formatDays, formatPriceRange, scopes, siteCopy, type Scope } from '@/lib/site'
import { cn } from '@/lib/utils'
import {
  actionButton,
  asOptions,
  Choices,
  conditionQuery,
  missingPrice,
  SizeField,
  useQuoteQuery,
  useSimilar,
  WorkCard,
} from '@/services/app/_components'

const scopeOptions: { value: Scope; label: string }[] = scopes.map((value) => ({
  value,
  label: siteCopy.scopes[value],
}))

/** 첫 화면에서 고른 조건을 이어받아, 금액이 나온 현장까지 크게 보여 준다. */
export function SimilarFinder() {
  const params = useSearchParams()
  const [space, setSpace] = useState<string>(
    siteCopy.spaces.find((item) => item === params.get('space')) ?? siteCopy.spaces[0],
  )
  const [size, setSize] = useState<number | null>(Number(params.get('size')?.match(/^\d{1,4}$/)?.[0]) || 18)
  const [scope, setScope] = useState<Scope>(scopes.find((item) => item === params.get('scope')) ?? 'all')
  const condition = { space, size, scope }
  useQuoteQuery(conditionQuery(condition))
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
            onChange={setSpace}
            className="mt-4 grid grid-cols-4 gap-1.5"
            chipClassName="px-0"
          />
          <SizeField value={size} onChange={setSize} className="mt-1.5" />
          <Choices
            label="공사 범위"
            options={scopeOptions}
            value={scope}
            onChange={(value) => setScope(value)}
            className="mt-1.5 grid grid-cols-3 gap-1.5"
            chipClassName="px-0"
          />
          <Link
            href={`/contact${conditionQuery(condition)}`}
            className={cn(actionButton(), 'mt-5 hidden w-full pc:flex')}
          >
            {similar.action}
          </Link>
        </div>
        <div aria-live="polite">
          {found ? (
            <>
              <p className="figures copy text-soft-foreground">
                {found.sameSpaces ? `비슷한 현장 ${found.works.length}곳의 공사비와 기간` : similar.otherSpaces}
              </p>
              <p className="figures mt-0.5 flex flex-wrap items-baseline gap-x-4">
                <strong className="text-[30px] leading-tight font-[650] tracking-[-0.035em] pc:text-[40px]">
                  {formatPriceRange(found.price)}
                </strong>
                <span className="text-[20px] font-[550] pc:text-[24px]">{formatDays(found.days)}</span>
              </p>
              <p className="copy-small mt-1.5 text-muted-foreground">{similar.note}</p>
              <div className="mt-6 grid gap-x-5 gap-y-8 min-[600px]:grid-cols-3">
                {found.works.map((work) => (
                  <WorkCard key={work.id} work={work} />
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="heading-section">{missingPrice(condition)}</p>
              <p className="copy mt-2 text-soft-foreground">
                {similar.photo}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
