'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import {
  actionButton,
  ComparePhoto,
  conditionQuery,
  textLink,
  useContent,
  useQuoteLinks,
  useQuoteQuery,
  WorkRecord,
} from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { Related } from './related'

const { nav } = siteCopy

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  const links = useQuoteLinks()
  const { price } = useContent()
  const hasTerms = Boolean(price.included.length || price.excluded.length)
  const chosen = links.selected.space ? links.selected : item
  const query = item && chosen ? conditionQuery(chosen, item.id) : ''
  useQuoteQuery(query)
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />
  const between = item.photos.slice(1, -1)
  const queryForOther = conditionQuery(links.selected)
  return (
    <article className="pb-4">
      <nav className="flex flex-wrap justify-between gap-2 px-(--gutter) py-2 pc:py-4">
        <Link href={`/works${queryForOther}`} className={`${textLink} no-underline`}>
          <ArrowLeftIcon />
          {nav.works}
        </Link>
        <Link href={`/about${query}`} className={textLink}>
          업체 정보
        </Link>
      </nav>
      <div className="grid items-start gap-6 px-(--gutter) pc:grid-cols-[minmax(0,2fr)_minmax(355px,1fr)] pc:gap-x-12 pc:gap-y-10">
        <ComparePhoto
          title={item.title}
          photos={{ before: item.photos[0].image, after: item.photos.at(-1)!.image }}
          className="aspect-[4/3]"
        />
        <aside className="pc:sticky pc:top-[calc(var(--bar)+24px)] pc:col-start-2 pc:row-span-2">
          <WorkRecord work={item} />
          <div className="mt-5 grid gap-2">
            <Link href={`/contact${query}`} className={cn(actionButton(), 'max-pc:hidden')}>
              이 사례로 견적 문의
            </Link>
            <Link href={`/price${query}${hasTerms ? '#cost-terms' : ''}`} className={cn(textLink, 'justify-center')}>
              {hasTerms ? '기본 견적과 별도 비용 확인' : '비용 안내'}
            </Link>
          </div>
        </aside>
        <section>
          <h2 className="heading-section">작업 내용</h2>
          <p className="copy mt-3 max-w-[40em] text-soft-foreground">{item.summary}</p>
          {between.length ? (
            <div className={cn('mt-5 grid gap-5', between.length > 1 && 'min-[600px]:grid-cols-2')}>
              {between.map(({ label, image }, index) => (
                <figure key={image.url + index}>
                  <img
                    src={image.url}
                    alt={`${item.title} ${label}`}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    className="w-full bg-cement"
                  />
                  <figcaption className="copy-small mt-2 text-soft-foreground">{label}</figcaption>
                </figure>
              ))}
            </div>
          ) : null}
        </section>
      </div>
      <Related work={item} query={queryForOther} />
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-28">
      <h1 className="heading-page">현장 사례를 찾을 수 없습니다</h1>
      <Link href="/works" className={cn(actionButton({ tone: 'line' }), 'mt-6')}>
        {nav.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div className="px-(--gutter) pt-16" aria-hidden="true">
      <div className="h-11 w-3/5 bg-cement" />
      <div className="mt-3 h-6 w-1/4 bg-cement" />
      <div className="mt-8 aspect-[4/3] bg-cement pc:mr-[428px]" />
    </div>
  )
}
