'use client'

import { Button } from '@/lib/components/ui/button'

export const choice =
  'min-h-12 rounded-[3px] border-[1.5px] border-sign/45 bg-white px-4 text-[17px] font-[680] hover:border-sign aria-pressed:border-sign aria-pressed:bg-sign aria-pressed:text-primary'

/** 하나만 고르는 큰 단추들. */
export function Choices({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange(value: string): void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={option === value}
          className={choice}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
