'use client'

import { findRelated, type WorkView } from '@/lib/site'
import { WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'

export function Related({ work: current, query }: { work: WorkView; query: string }) {
  const work = useWork((state) => ({ briefs: state.briefs.suspend() }))
  const items = findRelated(work.briefs.data, current)
  if (!items.length) return null
  return (
    <section className="mt-16 border-t border-border px-(--gutter) py-14 pc:mt-24 pc:py-20">
      <h2 className="heading-section">비슷한 현장</h2>
      <div className="mt-5 grid gap-x-6 gap-y-9 min-[600px]:grid-cols-3">
        {items.map((item) => (
          <WorkCard key={item.id} work={item} query={query} />
        ))}
      </div>
    </section>
  )
}
