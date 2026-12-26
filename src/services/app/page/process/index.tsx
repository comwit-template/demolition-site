'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, PageHead, useContent } from '@/services/app/_components'

const { before, ready, nav, quote } = siteCopy

export default function ProcessPage() {
  const { steps } = useContent()
  return (
    <>
      <PageHead title={nav.process}>사진 상담과 현장 방문을 거쳐 견적을 드립니다. 공사 당일에는 보양부터 폐기물 반출과 청소까지 진행합니다.</PageHead>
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
        <section className="px-(--gutter) pt-14 pc:pt-20">
          <h2 className="heading-section">철거 작업 순서</h2>
          {/* 넓은 화면에서는 위에 둘, 아래에 셋을 놓는다. 사진 비율은 줄마다 맞춘다. */}
          <ol className="mt-5 grid gap-x-5 gap-y-8 min-[600px]:grid-cols-6 pc:mt-7 pc:gap-y-11">
            {steps.map(({ title, body, image }, index) => (
              <li
                key={title}
                className={cn('min-[600px]:col-span-3', index > 1 && 'pc:col-span-2')}
              >
                <img
                  src={image.url}
                  width={image.width}
                  height={image.height}
                  alt=""
                  loading="lazy"
                  className={cn('aspect-[4/3] w-full bg-cement object-cover', index < 2 && 'pc:aspect-[16/10]')}
                />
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
        <Link href="/contact" className={cn(actionButton({ tone: 'line' }), 'mt-9 max-[599px]:w-full')}>
          {quote}
        </Link>
      </section>
    </>
  )
}
