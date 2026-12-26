'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { Brand, useContent, useQuoteLinks } from '@/services/app/_components'

const { nav } = siteCopy
const links = [
  ['/works', nav.works],
  ['/services', nav.services],
  ['/price', nav.price],
  ['/process', nav.process],
  ['/about', nav.about],
  ['/contact', nav.contact],
] as const

export function Footer() {
  const linksTo = useQuoteLinks()
  const { company, records } = useContent()
  const lines = [
    `대표 ${company.owner}`,
    `사업자등록번호 ${company.businessNumber}`,
    company.address,
    company.email,
    records.licenseNumber && `${records.licenseName} ${records.licenseNumber}`,
  ].filter(Boolean)
  return (
    <footer className="border-t border-border bg-cement px-(--gutter) py-10 pc:py-12">
      <div className="flex flex-col gap-6 pc:flex-row pc:items-center pc:justify-between">
        <Brand className="text-[20px] pc:text-[21px]" />
        <nav aria-label="하단 메뉴" className="flex flex-wrap gap-x-6">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={linksTo.resolve(href)}
              className="flex min-h-11 items-center text-[15px] font-[550] hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
      {!sampleSite && (
        <address className="copy-small mt-5 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground not-italic">
          {lines.map((line) => (
            <span key={line} className="figures">
              {line}
            </span>
          ))}
        </address>
      )}
      {sampleSite ? (
        <p className="copy-small mt-3 text-muted-foreground">
          업체 정보와 현장 사례, 공사비는 예시입니다. 사진은 AI로 제작했습니다.
        </p>
      ) : null}
    </footer>
  )
}
