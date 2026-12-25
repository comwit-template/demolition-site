'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { textLink, useContent } from '@/services/app/_components'

export function Services() {
  const { services } = useContent()
  return (
    <section className="border-t border-border px-(--gutter) py-14 pc:py-20">
      <div className="flex items-center justify-between gap-4">
        <h2 className="heading-section">{siteCopy.nav.services}</h2>
        <Link href="/services" className={textLink}>
          자세히 보기
          <ArrowRightIcon />
        </Link>
      </div>
      <ul className="mt-5 border-t border-foreground pc:mt-7">
        {services.map(({ title, body, items, image }, index) => (
          <li key={title} className="border-b border-border">
            <Link
              href={`/services#${index + 1}`}
              className="group grid grid-cols-[minmax(0,1fr)_96px] items-center gap-x-5 py-4 pc:grid-cols-[260px_minmax(0,1fr)_168px] pc:gap-x-10"
            >
              <h3 className="text-[18px] font-[650] tracking-[-0.025em] underline-offset-4 group-hover:underline pc:text-[22px]">
                {title}
              </h3>
              <div className="max-pc:row-start-2 max-pc:mt-1">
                <p className="copy text-foreground max-pc:text-[15px] pc:font-[600]">{items.join(', ')}</p>
                <p className="copy mt-0.5 text-[16px]! text-soft-foreground max-pc:hidden">{body}</p>
              </div>
              <img
                src={image.thumb ?? image.url}
                width={image.width}
                height={image.height}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full bg-cement object-cover max-pc:col-start-2 max-pc:row-span-2 max-pc:row-start-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
