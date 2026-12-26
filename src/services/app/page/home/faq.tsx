'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/lib/components/ui/accordion'
import { useContent } from '@/services/app/_components'

export function Faq() {
  const { faq } = useContent()
  if (!faq.length) return null
  return (
    <section className="grid gap-5 border-t border-border px-(--gutter) py-14 pc:grid-cols-[1fr_2fr] pc:gap-12 pc:py-20">
      <h2 className="heading-section">자주 묻는 질문</h2>
      <Accordion type="single" collapsible defaultValue="0" className="border-y border-border pc:-mt-2">
        {faq.map(({ question, answer }, index) => (
          <AccordionItem key={question} value={String(index)}>
            <AccordionTrigger className="heading-item items-center py-4 text-[17px]! pc:py-5">
              {question}
            </AccordionTrigger>
            <AccordionContent className="copy max-w-[42em] pb-5 text-soft-foreground">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
