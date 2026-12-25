'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { actionButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'
import { QuoteSheet } from './quote-sheet'

const { form, before } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  return (
    <div className="grid gap-10 pc:grid-cols-[minmax(0,1fr)_440px] pc:items-start pc:gap-16">
      <div>
        <h2 ref={title} tabIndex={-1} className="heading-section outline-none">
          견적 문의를 남겼어요
        </h2>
        <p className="copy mt-2 text-soft-foreground">
          {sampleSite
            ? '지금은 이 브라우저에만 저장돼요. 실제로 접수되지는 않았어요.'
            : '적어 주신 번호로 연락드릴게요.'}
        </p>
        {sent.failedPhotos ? (
          <p role="alert" className="mt-3 text-[16px] font-[600] text-destructive-strong">
            사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
          </p>
        ) : null}
        <h3 className="heading-item mt-9">이제 이렇게 진행해요</h3>
        <ol className="mt-3 border-t border-foreground">
          {before.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[28px_minmax(0,1fr)] border-b border-border py-4">
              <span className="figures text-[17px] text-muted-foreground">{index + 1}</span>
              <div>
                <p className="text-[17px] font-[650] tracking-[-0.02em]">{step.title}</p>
                <p className="copy mt-0.5 text-[15px]! text-soft-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <Button
          variant="plain"
          size="none"
          className={cn(actionButton({ tone: 'line' }), 'mt-8')}
          onClick={onReset}
        >
          다른 문의 하기
        </Button>
      </div>
      <QuoteSheet
        title="남긴 내용"
        input={sent}
        photoCount={sent.photoCount}
        extra={[
          [form.area.label, sent.area],
          [form.phone.label, sent.phone],
          ...(sent.message ? [[form.message.label, sent.message] as const] : []),
        ]}
      />
    </div>
  )
}
