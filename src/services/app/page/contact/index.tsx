'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { sampleSite } from '@/lib/site-mode'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'

export default function ContactPage() {
  const { company } = useContent()
  const params = useSearchParams()
  const router = useRouter()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  // 다른 사례나 조건에서 다시 들어오면 새로 적는다. 단계만 바뀔 때는 그대로 둔다.
  const from = ['space', 'size', 'scope', 'work'].map((key) => params.get(key) ?? '').join('|')
  /** 이 조건으로는 이미 보냈다. 다음 문의는 빈칸에서 시작한다. */
  const [used, setUsed] = useState<string | null>(null)
  const blank = from === '|||' || from === used
  return (
    <div className="px-(--gutter) pt-7 pb-20 pc:pt-14 pc:pb-28">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pc:mb-10">
        <h1 className="heading-page">{siteCopy.nav.contact}</h1>
        {!sampleSite && (
          <p className="figures copy flex flex-wrap items-center gap-x-4 text-soft-foreground">
            <a
              href={`tel:${company.phone}`}
              className="inline-flex min-h-11 items-center font-[600] hover:underline"
            >
              {company.phone}
            </a>
            <a
              href={`sms:${company.sms || company.phone}`}
              className="inline-flex min-h-11 items-center font-[600] hover:underline pc:hidden"
            >
              문자로 사진 보내기
            </a>
            {company.hours ? <span className="text-muted-foreground">{company.hours}</span> : null}
          </p>
        )}
      </header>
      {sampleSite && !inquiry.sent ? (
        <p className="copy mb-6 border-l-2 border-primary bg-cement px-4 py-3">
          실제 접수는 받지 않습니다. 예시 연락처와 사진을 사용해 주세요.
        </p>
      ) : null}
      {inquiry.sent ? (
        <ContactSent
          sent={inquiry.sent}
          onReset={() => {
            setUsed(from)
            inquiry.actions.reset()
            router.replace('/contact')
          }}
        />
      ) : (
        <ContactForm key={blank ? 'blank' : from} blank={blank} />
      )}
    </div>
  )
}
