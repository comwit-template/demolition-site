'use client'

import { MinusIcon, PlusIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'

const step =
  'grid h-full w-12 shrink-0 place-items-center text-foreground hover:bg-accent active:scale-100 [&_svg]:size-[18px]'

/** 평수. 직접 적거나 한 평씩 움직인다. 비우면 null 이다. */
export function SizeField({
  value,
  onChange,
  invalid,
  className,
}: {
  value: number | null
  onChange(value: number | null): void
  invalid?: boolean
  className?: string
}) {
  const move = (change: number) => onChange(Math.min(9999, Math.max(1, (value ?? 0) + change)))
  return (
    <div
      className={cn(
        'flex h-12 items-center border border-input bg-white focus-within:border-foreground',
        invalid && 'border-destructive',
        className,
      )}
    >
      <Button variant="plain" size="none" className={step} aria-label="한 평 줄이기" onClick={() => move(-1)}>
        <MinusIcon />
      </Button>
      <label className="flex min-w-0 flex-1 cursor-text items-baseline justify-center gap-1">
        <Input
          bare
          aria-label={siteCopy.work.size}
          aria-invalid={invalid || undefined}
          inputMode="numeric"
          className="figures field-sizing-content w-auto max-w-[4.5em] min-w-[1.4em] text-right text-[20px] font-[650] outline-none"
          value={value ?? ''}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
            onChange(Number(digits) || null)
          }}
        />
        <span className="text-[15px] text-muted-foreground">{siteCopy.work.sizeUnit}</span>
      </label>
      <Button variant="plain" size="none" className={step} aria-label="한 평 늘리기" onClick={() => move(1)}>
        <PlusIcon />
      </Button>
    </div>
  )
}
