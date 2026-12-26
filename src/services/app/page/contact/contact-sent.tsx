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
    <div className="grid gap-6 pc:grid-cols-[minmax(0,1fr)_440px] pc:items-start pc:gap-16">
      <div>
        <h2 ref={title} tabIndex={-1} className="heading-section outline-none">
          {sampleSite ? '견적 문의 미리보기' : '견적 문의를 접수했습니다'}
        </h2>
        <p className="copy mt-2 text-soft-foreground">
          {sampleSite
            ? '입력 내용은 이 브라우저에만 저장되며 업체에 전송되지 않습니다.'
            : '입력하신 전화번호로 연락드리겠습니다.'}
        </p>
        {sent.failedPhotos ? (
          <p role="alert" className="mt-3 text-[16px] font-[600] text-destructive-strong">
            {sampleSite
              ? `사진 ${sent.failedPhotos}장을 읽지 못했습니다.`
              : `사진 ${sent.failedPhotos}장을 첨부하지 못했습니다. 전화 상담 시 알려 주세요.`}
          </p>
        ) : null}
        {!sampleSite && (
          <>
            <h3 className="heading-item mt-9">견적 상담 절차</h3>
            <ol className="mt-3 border-t border-foreground">
              {before.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[28px_minmax(0,1fr)] border-b border-border py-4"
                >
                  <span className="figures text-[17px] text-muted-foreground">{index + 1}</span>
                  <div>
                    <p className="text-[17px] font-[650] tracking-[-0.02em]">{step.title}</p>
                    <p className="copy mt-0.5 text-[15px]! text-soft-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
        <Button
          variant="plain"
          size="none"
          className={cn(actionButton({ tone: 'line' }), 'mt-4')}
          onClick={onReset}
        >
          새 문의 작성
        </Button>
      </div>
      <QuoteSheet
        title="견적 문의 내역"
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
