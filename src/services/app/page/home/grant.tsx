'use client'

import { useContent } from '@/services/app/_components'

export function Grant() {
  const { grant } = useContent()
  if (!grant.show) return null
  return (
    <section className="grid gap-3 px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-16">
      <h2 className="heading-section">{grant.title}</h2>
      <p className="copy max-w-[40em] text-soft-foreground">{grant.body}</p>
    </section>
  )
}
