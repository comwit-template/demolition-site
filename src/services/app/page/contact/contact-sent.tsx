'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { signButton } from '@/services/app/_components'
import type { SentInquiry } from '@/services/app/state/inquiry'

const { form, work } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    title.current?.scrollIntoView({ block: 'center' })
  }, [])
  const rows = [
    [form.area.label, sent.area],
    ['공간', sent.space],
    [work.size, sent.size ? sent.size + work.sizeUnit : form.size.unknown],
    ['시기', sent.timing],
    [form.photos.label, sent.photoCount ? `${sent.photoCount}장` : '없음'],
    [form.phone.label, sent.phone],
  ]
  return (
    <div className="max-w-[820px]">
      <h2 ref={title} tabIndex={-1} className="sign-title outline-none">
        {sampleSite ? '이렇게 접수돼요.' : '문의를 받았어요.'}
      </h2>
      <p className="sign-body mt-[0.8em]">
        {sampleSite
          ? '견본 홈페이지라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '적어 주신 번호로 연락드릴게요.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className="mt-3 text-[17px] font-bold text-destructive-strong">
          사진 {sent.failedPhotos}장은 올리지 못했어요. 통화할 때 알려 주세요.
        </p>
      ) : null}
      <dl className="mt-9 border-t-[3px] border-sign text-[18px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 border-b border-sign/25 py-3.5">
            <dt className="shrink-0 text-[#55554f]">{label}</dt>
            <dd className="text-right font-extrabold">{value}</dd>
          </div>
        ))}
      </dl>
      <Button
        variant="plain"
        size="none"
        className={`${signButton({ tone: 'line' })} mt-9`}
        onClick={onReset}
      >
        다른 문의 하기
      </Button>
    </div>
  )
}
