'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, PageHead, useContent, useQuoteLinks } from '@/services/app/_components'

export default function ServicesPage() {
  const { services } = useContent()
  const links = useQuoteLinks()
  return (
    <>
      <PageHead title={siteCopy.nav.services} />
      <div className="px-(--gutter) pb-20 pc:pb-28">
        {services.map(({ title, body, items, image }, index) => (
          <section
            key={title}
            id={String(index + 1)}
            className={cn(
              'grid gap-5 border-t border-border py-7 first:border-foreground',
              image && 'pc:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] pc:gap-14',
            )}
          >
            <div
              className={
                image ? 'pc:order-1' : 'pc:grid pc:grid-cols-[1fr_2fr_1.6fr] pc:items-start pc:gap-8'
              }
            >
              <h2 className="heading-section">{title}</h2>
              <p className={cn('copy mt-3 max-w-[34em] text-soft-foreground', !image && 'pc:mt-0')}>{body}</p>
              {items.length ? (
                <>
                  <h3 className={cn('mt-6 text-[14px] text-muted-foreground', !image && 'pc:sr-only')}>
                    주요 작업 항목
                  </h3>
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
            {image ? (
              <img
                src={image.url}
                alt=""
                width={image.width}
                height={image.height}
                loading={index ? 'lazy' : 'eager'}
                className="aspect-[16/10] w-full bg-cement object-cover"
              />
            ) : null}
          </section>
        ))}
        <div className="border-t border-border pt-9">
          <Link href={links.contact} className={cn(actionButton({ tone: 'line' }), 'max-[599px]:w-full')}>
            {siteCopy.quote}
          </Link>
        </div>
      </div>
    </>
  )
}
