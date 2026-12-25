'use client'

import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 견적에 들어가는 것과 따로 정하는 것. */
export function IncludedTable({ className }: { className?: string }) {
  const { price } = useContent()
  const columns = [
    ['견적에 들어가는 것', price.included],
    ['따로 정하는 것', price.excluded],
  ] as const
  return (
    <div className={cn('grid gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-10', className)}>
      {columns.map(([title, items]) =>
        items.length ? (
          <div key={title}>
            <h3 className="heading-item border-b border-foreground pb-3">{title}</h3>
            <ul className="copy">
              {items.map((item) => (
                <li key={item} className="border-b border-border-strong/60 py-2.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null,
      )}
    </div>
  )
}
