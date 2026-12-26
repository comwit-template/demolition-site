'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, PageHead, useContent, useQuoteLinks } from '@/services/app/_components'

const { before, ready, nav, quote } = siteCopy

export default function ProcessPage() {
  const { steps } = useContent()
  const links = useQuoteLinks()
  return (
    <>
      <PageHead title={nav.process} />
      <section className="px-(--gutter)">
        <h2 className="heading-section">상담과 견적</h2>
        <ol className="mt-5 grid border-t border-foreground min-[600px]:grid-cols-2 min-[600px]:gap-x-10 pc:mt-7 pc:grid-cols-4">
          {before.map(({ title, body }, index) => (
            <li key={title} className="border-b border-border py-5">
              <h3 className="heading-item">
                <span className="figures mr-2 text-muted-foreground">{index + 1}</span>
                {title}
              </h3>
              <p className="copy mt-1.5 text-[16px]! text-soft-foreground">{body}</p>
            </li>
          ))}
        </ol>
      </section>
      {steps.length ? (
        <section className="px-(--gutter) pt-12 pc:pt-16">
          <h2 className="heading-section">철거 작업 순서</h2>
          {/* 넓은 화면에서는 위에 둘, 아래에 셋을 놓는다. 사진 비율은 줄마다 맞춘다. */}
          <ol className="mt-5 grid gap-x-5 gap-y-3 border-t border-foreground min-[600px]:grid-cols-6 pc:mt-7 pc:gap-y-6">
            {steps.map(({ title, body, image }, index) => (
              <li key={title} className={cn('min-[600px]:col-span-3', index > 1 && 'pc:col-span-2')}>
                {image ? (
                  <img
                    src={image.url}
                    width={image.width}
                    height={image.height}
                    alt=""
                    loading="lazy"
                    className={cn(
                      'aspect-[4/3] w-full bg-cement object-cover',
                      index < 2 && 'pc:aspect-[16/10]',
                    )}
                  />
                ) : null}
                <h3 className="mt-3.5 text-[19px] font-[650] tracking-[-0.025em] pc:text-[21px]">
                  <span className="figures mr-2 text-muted-foreground">{before.length + index + 1}</span>
                  {title}
                </h3>
                <p className="copy mt-0.5 text-soft-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <section className="mt-8 bg-cement px-(--gutter) py-14 pc:mt-12 pc:py-20">
        <h2 className="heading-section">공사 전 준비 사항</h2>
        <dl className="mt-5 grid border-t border-foreground min-[600px]:grid-cols-2 min-[600px]:gap-x-10 pc:mt-7">
          {ready.map(({ title, body }) => (
            <div key={title} className="border-b border-border-strong/60 py-5">
              <dt className="heading-item">{title}</dt>
              <dd className="copy mt-1 text-soft-foreground">{body}</dd>
            </div>
          ))}
        </dl>
        <Link href={links.contact} className={cn(actionButton({ tone: 'line' }), 'mt-9 max-[599px]:w-full')}>
          {quote}
        </Link>
      </section>
    </>
  )
}
