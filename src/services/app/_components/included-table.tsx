'use client'

import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 기본 견적 포함 항목과 별도 협의 항목. */
export function IncludedTable({ className }: { className?: string }) {
  const { price } = useContent()
  const columns = [
    ['기본 견적 포함 항목', price.included],
    ['별도 협의 항목', price.excluded],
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
