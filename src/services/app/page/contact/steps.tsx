'use client'

import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'

/** 어디까지 왔는지. 채운 단계는 눌러서 돌아간다. */
export function Steps({
  current,
  reached,
  onOpen,
}: {
  current: number
  reached: number
  onOpen(step: number): void
}) {
  return (
    <ol className="grid grid-cols-3 gap-2" aria-label="문의 단계">
      {siteCopy.form.steps.map((label, index) => (
        <li key={label} aria-current={index === current ? 'step' : undefined}>
          <Button
            variant="plain"
            size="none"
            disabled={index > reached}
            className="flex min-h-11 w-full flex-col items-start justify-start gap-0 border-t-2 border-border pt-2 text-left text-[14px] font-[550] tracking-[-0.02em] whitespace-normal text-muted-foreground active:scale-100 disabled:opacity-100 data-[current=true]:border-foreground data-[current=true]:text-foreground"
            data-current={index === current}
            onClick={() => onOpen(index)}
          >
            <span>
              <span className="figures mr-1.5">{index + 1}</span>
              {label}
            </span>
          </Button>
        </li>
      ))}
    </ol>
  )
}
