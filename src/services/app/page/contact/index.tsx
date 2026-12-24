'use client'

import { PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'

export default function ContactPage() {
  const { company, contact } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  return (
    <div className="grid min-[1000px]:grid-cols-[1fr_1.25fr]">
      <header className="px-(--gutter) pt-[max(36px,5vw)] pb-[max(40px,5vw)] min-[1000px]:sticky min-[1000px]:top-(--bar) min-[1000px]:self-start min-[1000px]:pr-[4vw]">
        <h1 className="slanted sign-hero origin-bottom-left min-[1000px]:text-[clamp(52px,6.4vw,128px)]!">
          {siteCopy.nav.contact}
        </h1>
        <p className="sign-body mt-[1.2em] text-sign-muted">{contact.body}</p>
        <a
          href={`tel:${company.phone}`}
          className="mt-[0.4em] inline-flex items-center gap-[0.35em] text-[clamp(30px,3.1vw,60px)] font-[870] tracking-[-0.04em] text-primary hover:text-sign-foreground [&_svg]:size-[0.85em] [&_svg]:fill-current"
        >
          <PhoneIcon />
          {company.phone}
        </a>
      </header>
      <div className="bg-sign-foreground px-(--gutter) py-[max(40px,5vw)] text-sign min-[1000px]:pl-[4.6vw]">
        {inquiry.sent ? (
          <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
        ) : (
          <ContactForm />
        )}
      </div>
    </div>
  )
}
