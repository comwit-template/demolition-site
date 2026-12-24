'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

type Service = SiteContent['services'][number]
const MAX = 6

export function ServiceList({
  services,
  onChange,
}: {
  services: Service[]
  onChange(services: Service[]): void
}) {
  const replace = (index: number, change: Partial<Service>) =>
    onChange(services.map((service, i) => (i === index ? { ...service, ...change } : service)))
  return (
    <>
      <div className="divide-y divide-border">
        {services.map((service, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={service.title || `${index + 1}번째 분야`}
              image={service.image}
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label="이름" required>
                <Input
                  value={service.title}
                  maxLength={16}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={service.body}
                  maxLength={200}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              <TextField label="하는 일" helperText="한 줄에 하나씩, 8개까지 적어 주세요.">
                <Textarea
                  value={service.items.join('\n')}
                  onChange={(event) => replace(index, { items: event.target.value.split('\n') })}
                />
              </TextField>
              {services.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(services.filter((_, i) => i !== index))}
                >
                  이 분야 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {services.length < MAX ? (
        <Button
          variant="outline"
          onClick={() =>
            onChange([...services, { title: '', body: '', items: [], image: services[0].image }])
          }
        >
          분야 추가
        </Button>
      ) : null}
    </>
  )
}
