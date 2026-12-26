'use client'

import { sampleSite } from '@/lib/site-mode'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MenuIcon, XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { actionButton, Brand, useContent, useQuoteLinks } from '@/services/app/_components'

const links = [
  ['/works', siteCopy.nav.works],
  ['/services', siteCopy.nav.services],
  ['/price', siteCopy.nav.price],
  ['/process', siteCopy.nav.process],
  ['/about', siteCopy.nav.about],
] as const

export function Header() {
  const linksTo = useQuoteLinks()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { company } = useContent()
  const current = (href: string) => (pathname.startsWith(href) ? 'page' : undefined)
  return (
    <header
      className="sticky top-0 z-[calc(var(--z-appbar)+1)] flex h-(--bar) items-center justify-between gap-6 border-b border-border bg-white px-(--gutter)"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      onClick={(event) => {
        if ((event.target as Element).closest('a')) setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Brand />
      <nav aria-label="주요 메뉴" className="hidden h-full items-center gap-[clamp(20px,2.4vw,36px)] pc:flex">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={linksTo.resolve(href)}
            aria-current={current(href)}
            className="flex h-full items-center border-y-2 border-transparent text-[16px] font-[550] tracking-[-0.02em] hover:border-b-border-strong aria-[current=page]:border-b-foreground"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="hidden items-center gap-5 pc:flex">
        {!sampleSite && (
          <a
            href={`tel:${company.phone}`}
            className="figures hidden min-h-11 items-center text-[15px] font-[600] hover:underline min-[1120px]:flex"
          >
            {company.phone}
          </a>
        )}
        {/* 문의 화면에는 단계를 넘기는 단추가 있어 같은 색 단추를 겹쳐 두지 않는다. */}
        {pathname.startsWith('/contact') ? null : (
          <Link href={linksTo.contact} className={cn(actionButton(), 'h-11 px-5 text-[15px]')}>
            {siteCopy.quote}
          </Link>
        )}
      </div>
      <Button
        variant="plain"
        size="none"
        className="-mr-2.5 size-11 pc:hidden [&_svg]:size-6"
        aria-expanded={open}
        aria-controls="navigation"
        aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
        onClick={() => setOpen(!open)}
      >
        {open ? <XIcon /> : <MenuIcon />}
      </Button>
      <nav
        id="navigation"
        aria-label="휴대폰 메뉴"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--bar)-var(--dock))] overflow-y-auto border-b border-border bg-white px-(--gutter) pb-3 pc:hidden"
      >
        {[...links, ['/contact', siteCopy.nav.contact] as const].map(([href, label]) => (
          <Link
            key={href}
            href={linksTo.resolve(href)}
            aria-current={current(href)}
            className="flex h-[52px] items-center border-t border-border text-[17px] font-[600] first:border-t-0 aria-[current=page]:text-primary"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
