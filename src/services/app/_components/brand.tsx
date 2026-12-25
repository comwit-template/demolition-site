'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 이름만으로 된 로고. 낱말 사이를 보통보다 조금 넓힌다. */
export function Brand({ className }: { className?: string }) {
  const { company } = useContent()
  return (
    <Link
      href="/"
      className={cn(
        'figures inline-flex min-h-11 items-center text-[21px] font-[750] tracking-[-0.01em] whitespace-nowrap [word-spacing:0.14em]',
        className,
      )}
    >
      {company.name}
    </Link>
  )
}
