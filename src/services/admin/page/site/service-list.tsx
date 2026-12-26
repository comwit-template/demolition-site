'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { ItemList, PhotoField } from '@/services/admin/_components'

type Service = SiteContent['services'][number]

export function ServiceList({
  services,
  onChange,
}: {
  services: Service[]
  onChange(services: Service[]): void
}) {
  return (
    <ItemList
      name="분야"
      items={services}
      min={1}
      max={10}
      blank={() => ({ title: '', body: '', items: [], image: null })}
      onChange={onChange}
    >
      {(service, replace, index) => (
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <div>
            <PhotoField
              label={service.title || `${index + 1}번째 분야`}
              image={service.image}
              onChange={(image) => replace({ image })}
            />
            {service.image ? (
              <Button variant="ghost" size="sm" onClick={() => replace({ image: null })}>
                사진 삭제
              </Button>
            ) : null}
          </div>
          <div className="space-y-4">
            <TextField label="이름" required>
              <Input
                value={service.title}
                maxLength={16}
                onChange={(event) => replace({ title: event.target.value })}
              />
            </TextField>
            <TextField label="설명" required>
              <Textarea
                value={service.body}
                maxLength={200}
                onChange={(event) => replace({ body: event.target.value })}
              />
            </TextField>
            <TextField label="주요 작업 항목" helperText="한 줄에 하나씩, 8개까지 적어 주세요.">
              <Textarea
                value={service.items.join('\n')}
                onChange={(event) => replace({ items: event.target.value.split('\n') })}
              />
            </TextField>
          </div>
        </div>
      )}
    </ItemList>
  )
}
