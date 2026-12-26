'use client'

import { sampleSite } from '@/lib/site-mode'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import {
  actionButton,
  ContactFacts,
  PageHead,
  SitePhoto,
  useContent,
  useQuoteLinks,
} from '@/services/app/_components'

export default function AboutPage() {
  const { about, company, services } = useContent()
  const photos = [
    { key: 'team', image: about.team, className: 'aspect-[3/2]' },
    { key: 'tools', image: about.tools, className: 'aspect-[4/3]' },
  ].filter(({ image }) => sampleSite || image !== null)
  const links = useQuoteLinks()
  return (
    <>
      <PageHead title={siteCopy.nav.about}>{about.body}</PageHead>
      <section className="grid gap-10 px-(--gutter) pb-12 pc:grid-cols-2 pc:gap-16 pc:pb-16">
        <div>
          <h2 className="heading-section">철거 분야</h2>
          <ul className="mt-5 border-t border-foreground">
            {services.map(({ title, items }, index) => (
              <li key={title} className="border-b border-border">
                <Link
                  href={`/services${links.query}#${index + 1}`}
                  className="grid grid-cols-[112px_minmax(0,1fr)] gap-4 py-3.5 hover:underline"
                >
                  <span className="text-[16px] font-[650]">{title}</span>
                  <span className="text-[15px] text-soft-foreground">{items.join(', ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="order-first">
          <h2 className="heading-section">업체 정보</h2>
          <ContactFacts className="mt-5" />
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {!sampleSite && (
              <a
                href={`tel:${company.phone}`}
                className="figures inline-flex min-h-11 items-center text-[22px] font-[650] hover:underline"
              >
                {company.phone}
              </a>
            )}
            <Link href={links.contact} className={actionButton({ tone: 'line' })}>
              {siteCopy.quote}
            </Link>
          </div>
        </div>
      </section>
      {photos.length ? (
        <div
          className={cn(
            'grid gap-3 px-(--gutter) pb-14 pc:gap-5',
            photos.length > 1 && 'grid-cols-[9fr_8fr] pc:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]',
          )}
        >
          {photos.map(({ key, image, className }) => (
            <SitePhoto
              key={key}
              image={image}
              className={cn(
                className,
                key === 'tools' && photos.length > 1 && 'pc:aspect-auto pc:self-stretch',
              )}
            />
          ))}
        </div>
      ) : null}
    </>
  )
}
