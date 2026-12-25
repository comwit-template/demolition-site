'use client'

import type { Field } from './draft'

/** 물음 하나. 이름, 고르는 칸, 빠졌을 때의 안내. */
export function Question({
  name,
  label,
  hint,
  error,
  children,
}: {
  name: Field | 'photos'
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div id={`field-${name}`} role="group" aria-labelledby={`label-${name}`}>
      <p id={`label-${name}`} className="heading-item">
        {label}
      </p>
      {hint ? <p className="copy-small mt-0.5 text-muted-foreground">{hint}</p> : null}
      <div className="mt-3">{children}</div>
      {error ? (
        <p role="alert" className="mt-2 text-[15px] font-[600] text-destructive-strong">
          {error}
        </p>
      ) : null}
    </div>
  )
}
export const inputLook = 'h-12 rounded-[2px] border border-input bg-white px-4 text-[16px]'
