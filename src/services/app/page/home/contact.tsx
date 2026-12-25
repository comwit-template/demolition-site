'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, ContactFacts, useContent } from '@/services/app/_components'

export function Contact() {
  const { company } = useContent()
  return (
    <section className="grid gap-8 border-t border-border px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <div>
        <h2 className="heading-section">비워야 하는 날이 정해졌나요?</h2>
        <p className="copy mt-2.5 text-soft-foreground">사진 몇 장이면 이야기를 시작할 수 있어요.</p>
        <a
          href={`tel:${company.phone}`}
          className="figures mt-4 inline-flex min-h-11 items-center text-[24px] font-[650] hover:underline"
        >
          {company.phone}
        </a>
        <div className="mt-3">
          <Link href="/contact" className={cn(actionButton({ tone: 'line' }), 'max-[599px]:w-full')}>
            {siteCopy.quote}
          </Link>
        </div>
      </div>
      <ContactFacts />
    </section>
  )
}
