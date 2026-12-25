'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 이름만으로 된 로고. */
export function Brand({ className }: { className?: string }) {
  const { company } = useContent()
  return (
    <Link
      href="/"
      className={cn(
        'wordmark inline-flex min-h-11 items-center text-[23px] whitespace-nowrap pc:text-[25px]',
        className,
      )}
    >
      {company.name}
    </Link>
  )
}
