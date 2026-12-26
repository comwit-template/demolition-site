'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, ContactFacts, useContent, useQuoteLinks } from '@/services/app/_components'

export function Contact() {
  const linksTo = useQuoteLinks()
  const { company } = useContent()
  return (
    <section className="grid gap-8 border-t border-border px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <div>
        <h2 className="heading-section">철거 일정과 견적 문의</h2>
        <p className="copy mt-2.5 text-soft-foreground">현장 사진과 철거 완료 희망일을 알려 주시면 작업 범위와 일정을 확인합니다.</p>
        <a
          href={`tel:${company.phone}`}
          className="figures mt-4 inline-flex min-h-11 items-center text-[24px] font-[650] hover:underline"
        >
          {company.phone}
        </a>
        <div className="mt-3">
          <Link href={linksTo.contact} className={cn(actionButton({ tone: 'line' }), 'max-[599px]:w-full')}>
            {siteCopy.quote}
          </Link>
        </div>
      </div>
      <ContactFacts />
    </section>
  )
}
