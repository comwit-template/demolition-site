'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'

const cell = 'flex h-[60px] items-center justify-center text-[15px] font-[600] tracking-[-0.02em]'

/** 휴대폰 아래에 늘 있는 세 칸. */
export function CallDock() {
  const { company } = useContent()
  return (
    <div className="fixed inset-x-0 bottom-0 z-(--z-appbar) grid h-(--dock) grid-cols-[1fr_1.25fr_1.6fr] border-t border-border bg-white pc:hidden">
      <a href={`tel:${company.phone}`} className={cell}>
        전화
      </a>
      <a href={`sms:${company.sms || company.phone}`} className={`${cell} border-l border-border`}>
        문자로 사진
      </a>
      <Link href="/contact" className={`${cell} bg-primary text-[16px] font-[650] text-primary-foreground`}>
        {siteCopy.quoteShort}
      </Link>
    </div>
  )
}
