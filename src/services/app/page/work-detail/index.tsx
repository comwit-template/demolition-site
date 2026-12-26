'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { formatFloor, formatPrice, formatSize, siteCopy, type WorkView } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { cn } from '@/lib/utils'
import { actionButton, ComparePhoto, conditionQuery, textLink, useQuoteQuery } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { Related } from './related'

const { work: words, nav, scopes } = siteCopy

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  useQuoteQuery(item ? conditionQuery(item, item.id) : '')
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />
  const between = item.photos.slice(1, -1)
  return (
    <article className="pb-4">
      <header className="px-(--gutter) pt-4 pb-5 pc:pt-8 pc:pb-7">
        <Link href="/works" className={`${textLink} no-underline`}>
          <ArrowLeftIcon />
          {nav.works}
        </Link>
        <h1 className="heading-page mt-1">{item.title}</h1>
        <p className="figures copy mt-1.5 text-soft-foreground">
          {item.area} · {item.space} · {scopes[item.scope]}
        </p>
      </header>
      <div className="pc:grid pc:grid-cols-[minmax(0,1fr)_380px] pc:items-start pc:gap-12 pc:px-(--gutter)">
        <div>
          <ComparePhoto
            title={item.title}
            photos={{ before: item.photos[0].image, after: item.photos.at(-1)!.image }}
            className="aspect-[4/3]"
          />
          <Facts work={item} className="pc:hidden" />
          <div className="max-pc:px-(--gutter)">
            <div className="mt-10 grid gap-9 min-[600px]:grid-cols-2 min-[600px]:gap-10 pc:mt-12">
              <Lines title={words.tasks} items={item.tasks} />
              <Lines title={words.kept} items={item.kept} />
            </div>
          </div>
          {between.length ? (
            <section className="mt-12 pc:mt-16">
              <h2 className="heading-section max-pc:px-(--gutter)">철거 과정</h2>
              <div className={cn('mt-4 grid gap-3 pc:gap-5', between.length > 1 && 'min-[600px]:grid-cols-2')}>
                {between.map(({ label, image }) => (
                  <img
                    key={image.url}
                    src={image.url}
                    alt={`${item.title} ${label}`}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    className="aspect-[4/3] w-full bg-cement object-cover"
                  />
                ))}
              </div>
            </section>
          ) : null}
          <section className="mt-12 max-pc:px-(--gutter) pc:mt-16">
            <h2 className="heading-section">주요 작업 내용</h2>
            <p className="copy mt-3 max-w-[40em] text-soft-foreground">{item.summary}</p>
          </section>
        </div>
        <aside className="mt-10 max-pc:px-(--gutter) pc:sticky pc:top-[calc(var(--bar)+24px)] pc:mt-0">
          <Facts work={item} className="max-pc:hidden" />
          <Link
            href={`/contact${conditionQuery(item, item.id)}`}
            className={cn(actionButton(), 'w-full pc:mt-6')}
          >
            이 사례로 견적 문의
          </Link>
        </aside>
      </div>
      <Related work={item} />
    </article>
  )
}

/** 평수, 기간, 금액, 층. 금액을 비운 사례는 금액 칸이 빠진다. */
function Facts({ work, className }: { work: WorkView; className?: string }) {
  const floor = formatFloor(work)
  const rows = [
    [words.size, formatSize(work.size)],
    [words.days, `${work.days}일`],
    ...(work.price === null ? [] : [[words.price, formatPrice(work.price)]]),
    ...(floor ? [[words.floor, floor]] : []),
  ]
  return (
    <div className={className}>
      <dl className="grid grid-cols-2 border-border max-pc:border-b pc:block pc:border-t pc:border-t-foreground">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="border-border p-4 max-pc:px-5 max-pc:odd:border-r max-pc:nth-[n+3]:border-t pc:flex pc:items-baseline pc:justify-between pc:gap-4 pc:border-b pc:px-0 pc:py-4"
          >
            <dt className="text-[14px] text-muted-foreground pc:text-[15px]">{label}</dt>
            <dd className="figures mt-0.5 text-[18px] font-[650] pc:text-right pc:text-[20px]">{value}</dd>
          </div>
        ))}
      </dl>
      {work.price === null ? null : (
        <p className="copy-small mt-3 text-muted-foreground max-pc:px-5">{words.priceNote}</p>
      )}
    </div>
  )
}

function Lines({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <section>
      <h2 className="heading-item border-b border-foreground pb-3">{title}</h2>
      <ul className="copy">
        {items.map((item) => (
          <li key={item} className="border-b border-border py-2.5">
            {item}
          </li>
        ))}
      </ul>
    </section>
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
