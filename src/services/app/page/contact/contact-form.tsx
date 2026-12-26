'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type Condition } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { actionButton, SimilarResult, useSimilar } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { useInquiry } from '@/services/app/state/inquiry'
import { draftFrom, errorsAt, parseDraft, STEP_FIELDS, type Draft, type Errors } from './draft'
import type { PickedPhoto } from './photo-picker'
import { QuoteSheet } from './quote-sheet'
import { StepContact } from './step-contact'
import { StepPhotos } from './step-photos'
import { StepSpace } from './step-space'
import { Steps } from './steps'

const { form, similar } = siteCopy
const LAST = form.steps.length - 1

/** 세 단계 문의. 단계는 주소에 남아서 뒤로 가기로도 돌아가고, 적은 내용은 그대로다. */
export function ContactForm({ blank }: { blank: boolean }) {
  const params = useSearchParams()
  const [draft, setDraft] = useState<Draft>(() => draftFrom(new URLSearchParams(blank ? '' : params)))
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Errors>({})
  /** 여기까지는 채웠다. 주소만 고쳐서 앞 단계를 건너뛸 수 없다. */
  const [reached, setReached] = useState(0)
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const step = Math.min(Math.max((Math.floor(Number(params.get('step'))) || 1) - 1, 0), reached)
  const condition: Condition = {
    space: draft.space ?? '',
    size: draft.sizeUnknown ? null : draft.size,
    scope: draft.scope ?? 'all',
  }
  const works = useWork((state) => ({ briefs: state.briefs.suspend() }))
  const reference = works.briefs.data.find((work) => work.id === draft.workId)
  const found = useSimilar(condition)
  const compare = condition.space && condition.size && draft.scope
  const parsed = parseDraft({ ...draft, area: '서울', phone: '0100000000', agreed: true })

  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(step)
  useEffect(() => {
    if (shown.current === step) return
    shown.current = step
    heading.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [step])

  function change(next: Partial<Draft>) {
    setReached(step)
    setDraft((current) => ({ ...current, ...next }))
    setErrors((current) => {
      const rest = { ...current }
      for (const key of Object.keys(next)) delete rest[key as keyof Errors]
      if ('sizeUnknown' in next) delete rest.size
      if ('dateUnknown' in next) delete rest.wantedDate
      return rest
    })
  }
  function open(to: number) {
    const query = new URLSearchParams(params)
    query.set('step', String(to + 1))
    window.history.pushState(null, '', `?${query}`)
  }
  function showErrors(next: Errors) {
    // 오류 글까지 그린 다음에 그 칸으로 옮긴다.
    flushSync(() => setErrors(next))
    const first = STEP_FIELDS[step].find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, textarea, button')?.focus({ preventScroll: true })
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = errorsAt(draft, step)
    if (Object.keys(next).length) return showErrors(next)
    setErrors({})
    if (step < LAST) {
      setReached(Math.max(reached, step + 1))
      return open(step + 1)
    }
    const complete = parseDraft({ ...draft, workId: reference?.id ?? null })
    if (complete.success)
      await inquiry.actions.send(
        complete.data,
        photos.map((photo) => photo.file),
      )
  }

  const stepProps = { draft, errors, onChange: change }
  return (
    <div className="grid gap-8 pc:grid-cols-[minmax(0,1fr)_380px] pc:items-start pc:gap-16">
      <form noValidate onSubmit={submit} className="min-w-0">
        <Steps current={step} reached={reached} onOpen={open} />
        {reference && step < LAST ? (
          <div className="mt-5 flex items-center gap-3 border-b border-border pb-3">
            <img
              src={reference.photos[0].image.thumb ?? reference.photos[0].image.url}
              alt=""
              className="h-14 w-20 object-cover"
            />
            <div className="flex-1">
              <p className="copy-small text-muted-foreground">참고 사례</p>
              <p className="text-[16px] font-[600]">{reference.title}</p>
            </div>
            <Button
              variant="plain"
              size="none"
              className="min-h-11 px-2"
              onClick={() => change({ workId: null })}
            >
              사례 제외
            </Button>
          </div>
        ) : null}
        {step < LAST && compare && found && !reference ? (
          <div className="mt-6 bg-cement p-5 pc:hidden">
            <SimilarResult condition={condition} found={found} className="[&_[data-part=from]]:hidden" />
          </div>
        ) : null}
        <h2 ref={heading} tabIndex={-1} className="heading-section mt-8 outline-none pc:mt-10">
          {form.steps[step]}
        </h2>
        <div className="mt-7 grid gap-9">
          {step === 0 ? <StepSpace {...stepProps} /> : null}
          {step === 1 ? <StepPhotos {...stepProps} photos={photos} onPhotos={setPhotos} /> : null}
          {step === LAST ? <StepContact {...stepProps} /> : null}
        </div>
        {step === LAST && parsed.success ? (
          <div className="mt-9 pc:hidden">
            <QuoteSheet title="문의 내용 확인" input={parsed.data} photoCount={photos.length} />
          </div>
        ) : null}
        {inquiry.error ? (
          <p role="alert" className="mt-6 text-[16px] font-[600] text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite && step === LAST ? (
          <p className="copy mt-8 border-l-2 border-primary bg-cement p-4">
            문의 내용만 이 브라우저에 저장합니다. 사진은 저장하지 않습니다.
          </p>
        ) : null}
        <div className="mt-6 flex gap-2.5">
          {step > 0 ? (
            <Button
              variant="plain"
              size="none"
              className={cn(actionButton({ tone: 'line' }), 'px-5')}
              onClick={() => open(step - 1)}
            >
              이전
            </Button>
          ) : null}
          <Button
            type="submit"
            variant="plain"
            size="none"
            disabled={inquiry.isSending}
            className={cn(actionButton(), 'flex-1 min-[600px]:max-w-[320px]')}
          >
            {step < LAST
              ? '다음'
              : inquiry.isSending
                ? '처리 중…'
                : sampleSite
                  ? '이 브라우저에 저장'
                  : '견적 문의 보내기'}
          </Button>
        </div>
      </form>
      <aside className="max-pc:hidden pc:sticky pc:top-[calc(var(--bar)+24px)]">
        {step === LAST && parsed.success ? (
          <QuoteSheet title="문의 내용 확인" input={parsed.data} photoCount={photos.length} />
        ) : compare && found ? (
          <div className="bg-cement p-6">
            <h2 className="heading-item mb-3 border-b border-border-strong/70 pb-3">{similar.title}</h2>
            <SimilarResult condition={condition} found={found} />
          </div>
        ) : null}
      </aside>
    </div>
  )
}
