'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { textLink, useContent } from '@/services/app/_components'

/** 한 현장이 어떤 순서로 비워지는지. */
export function WorkDay() {
  const { steps } = useContent()
  if (!steps.length) return null
  return (
    <section className="border-t border-border px-(--gutter) py-14 pc:py-20">
      <div className="flex items-center justify-between gap-4">
        <h2 className="heading-section">한 현장의 하루</h2>
        <Link href="/process" className={textLink}>
          {siteCopy.nav.process}
          <ArrowRightIcon />
        </Link>
      </div>
      <ol className="mt-5 grid gap-5 pc:mt-7 pc:auto-cols-fr pc:grid-flow-col">
        {steps.map(({ title, body, image }) => (
          <li key={title} className="grid grid-cols-[128px_minmax(0,1fr)] items-center gap-4 pc:block">
            <img
              src={image.thumb ?? image.url}
              width={image.width}
              height={image.height}
              alt=""
              loading="lazy"
              className="aspect-[4/3] w-full bg-cement object-cover"
            />
            <div className="pc:mt-3.5">
              <h3 className="heading-item">{title}</h3>
              <p className="copy mt-0.5 text-[15px]! text-soft-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
