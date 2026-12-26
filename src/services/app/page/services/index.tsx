'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, PageHead, useContent } from '@/services/app/_components'

export default function ServicesPage() {
  const { services } = useContent()
  return (
    <>
      <PageHead title={siteCopy.nav.services}>
        철거할 부분과 남길 시설을 미리 구분합니다. 보존할 시설은 노란 테이프로 표시해 주세요.
      </PageHead>
      <div className="px-(--gutter) pb-20 pc:pb-28">
        {services.map(({ title, body, items, image }, index) => (
          <section
            key={title}
            id={String(index + 1)}
            className="grid gap-5 border-t border-border py-9 first:border-foreground pc:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] pc:gap-14 pc:py-12"
          >
            <div className="pc:order-1">
              <h2 className="heading-section">{title}</h2>
              <p className="copy mt-3 max-w-[34em] text-soft-foreground">{body}</p>
              {items.length ? (
                <>
                  <h3 className="mt-6 text-[14px] text-muted-foreground">주요 작업 항목</h3>
                  <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5">
                    {items.map((item) => (
                      <li key={item} className="text-[16px] font-[600] tracking-[-0.015em]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
            <img
              src={image.url}
              alt=""
              width={image.width}
              height={image.height}
              loading={index ? 'lazy' : 'eager'}
              className="aspect-[16/10] w-full bg-cement object-cover"
            />
          </section>
        ))}
        <div className="border-t border-border pt-9">
          <Link href="/contact" className={cn(actionButton({ tone: 'line' }), 'max-[599px]:w-full')}>
            {siteCopy.quote}
          </Link>
        </div>
      </div>
    </>
  )
}
