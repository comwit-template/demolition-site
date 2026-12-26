'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useWork } from '@/services/app/state/work'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { conditionQuery, useContent, useQuoteLinks } from '@/services/app/_components'

const cell = 'flex h-[60px] items-center justify-center text-[15px] font-[600] tracking-[-0.02em]'

export function CallDock() {
  const linksTo = useQuoteLinks()
  const pathname = usePathname()
  const home = pathname === '/'
  const { company } = useContent()
  return (
    <div className="fixed inset-x-0 bottom-0 z-(--z-appbar) grid h-(--dock) grid-cols-[1fr_1.25fr_1.6fr] border-t border-border bg-white pc:hidden">
      {sampleSite ? (
        <>
          <Link href={linksTo.resolve('/works')} className={cell}>
            현장 사례
          </Link>
          <Link href={linksTo.price} className={`${cell} border-l border-border`}>
            비용 안내
          </Link>
        </>
      ) : (
        <>
          <a href={`tel:${company.phone}`} className={cell}>
            전화
          </a>
          <a href={`sms:${company.sms || company.phone}`} className={`${cell} border-l border-border`}>
            사진 문자 전송
          </a>
        </>
      )}
      {home && !linksTo.query ? <FeaturedAction /> : <QuoteAction href={linksTo.contact} featured={pathname.startsWith('/works/')} />}
    </div>
  )
}

function FeaturedAction() {
  const work = useWork((state) => ({ featured: state.featured.suspend() }))
  const item = work.featured.data
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const record = document.getElementById('featured-work')
    if (!record) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '-60px 0px -60px',
    })
    observer.observe(record)
    return () => observer.disconnect()
  }, [item?.id])
  return item && visible ? (
    <QuoteAction href={`/contact${conditionQuery(item, item.id)}`} featured />
  ) : (
    <QuoteAction href="/contact" />
  )
}

function QuoteAction({ href, featured }: { href: string; featured?: boolean }) {
  return (
    <Link href={href} className={`${cell} bg-primary text-[16px] font-[650] text-primary-foreground`}>
      {featured ? '이 사례로 문의' : siteCopy.quoteShort}
    </Link>
  )
}
