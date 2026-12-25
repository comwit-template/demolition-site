'use client'

import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { ItemList } from '@/services/admin/_components'

export function FaqList({
  faq,
  onChange,
}: {
  faq: SiteContent['faq']
  onChange(faq: SiteContent['faq']): void
}) {
  return (
    <ItemList
      name="질문"
      items={faq}
      max={10}
      blank={() => ({ question: '', answer: '' })}
      onChange={onChange}
    >
      {(item, replace) => (
        <div className="space-y-4">
          <TextField label="질문" required>
            <Input
              value={item.question}
              maxLength={60}
              onChange={(event) => replace({ question: event.target.value })}
            />
          </TextField>
          <TextField label="답" required>
            <Textarea
              value={item.answer}
              maxLength={300}
              onChange={(event) => replace({ answer: event.target.value })}
            />
          </TextField>
        </div>
      )}
    </ItemList>
  )
}
