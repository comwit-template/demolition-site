'use client'

import { Button } from '@/lib/components/ui/button'
import { cn } from '@/lib/utils'

const chip =
  'h-11 rounded-[2px] border border-input bg-white px-4 text-[15px] font-[550] tracking-[-0.015em] text-foreground hover:border-foreground aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground active:scale-100'

/** 하나만 고르는 칸들. */
export function Choices<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  chipClassName,
}: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T | null
  onChange(value: T): void
  className?: string
  chipClassName?: string
}) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {options.map((option) => (
        <Button
          key={option.value}
          variant="plain"
          size="none"
          aria-pressed={option.value === value}
          className={cn(chip, chipClassName)}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
export const asOptions = <T extends string>(values: readonly T[]) =>
  values.map((value) => ({ value, label: value }))
