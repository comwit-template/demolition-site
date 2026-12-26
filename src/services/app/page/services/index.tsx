'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { actionButton, PageHead, SitePhoto, useContent, useQuoteLinks } from '@/services/app/_components'

export default function ServicesPage() {
  const { services } = useContent()
  const links = useQuoteLinks()
  return (
    <>
      <PageHead title={siteCopy.nav.services} />
      <div className="px-(--gutter) pb-20 pc:pb-28">
        {services.map(({ title, body, items, image }, index) => {
          const showPhoto = sampleSite || !!image
          return (
            <section
              key={title}
              id={String(index + 1)}
              className={cn(
                'flow-root border-t border-border py-7 first:border-foreground pc:grid',
                showPhoto && 'pc:items-start pc:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] pc:gap-14',
              )}
            >
              <SitePhoto
                image={image}
                className="aspect-[16/10] max-pc:float-right max-pc:mb-2 max-pc:ml-4 max-pc:w-[32%]"
                loading={index ? 'lazy' : 'eager'}
              />
              <div
                className={cn(!showPhoto && 'pc:grid pc:grid-cols-[1fr_2fr_1.6fr] pc:items-start pc:gap-8')}
              >
                <h2 className="heading-section">{title}</h2>
                <p className={cn('copy mt-3 max-w-[34em] text-soft-foreground', !showPhoto && 'pc:mt-0')}>
                  {body}
                </p>
                {items.length ? (
                  <>
                    <h3 className={cn('mt-6 text-[14px] text-muted-foreground', !showPhoto && 'pc:sr-only')}>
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
            </section>
          )
        })}
        <div className="border-t border-border pt-9">
          <Link href={links.contact} className={cn(actionButton({ tone: 'line' }), 'max-[599px]:w-full')}>
            {siteCopy.quote}
          </Link>
        </div>
      </div>
    </>
  )
}
