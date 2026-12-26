'use client'

import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, type SiteContent } from '@/lib/site'
import { AdminSection, ItemList } from '@/services/admin/_components'

type Price = SiteContent['price']

export function PriceSection({ price, onChange }: { price: Price; onChange(change: Partial<Price>): void }) {
  return (
    <AdminSection title={siteCopy.nav.price}>
      <TextField
        label="공사비 공통 표기 기준"
        helperText="모든 사례에 공통인 부가세와 처리비 포함 여부 등을 적습니다."
      >
        <Input
          value={price.basis ?? ''}
          maxLength={80}
          onChange={(event) => onChange({ basis: event.target.value })}
        />
      </TextField>
      <label className="flex items-center justify-between gap-4 text-body-sm font-semibold">
        <span>
          비슷한 현장의 공사비 표시
          <span className="mt-0.5 block font-normal text-muted-foreground">
            비슷한 공개 사례 중 공사비를 입력한 현장이 두 곳 이상일 때 표시합니다.
          </span>
        </span>
        <Switch checked={price.showSimilar} onCheckedChange={(showSimilar) => onChange({ showSimilar })} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            ['included', '기본 견적 포함 항목'],
            ['excluded', '별도 협의 항목'],
          ] as const
        ).map(([key, label]) => (
          <TextField key={key} label={label} helperText="한 줄에 하나씩, 8개까지 적어 주세요.">
            <Textarea
              className="min-h-32"
              value={price[key].join('\n')}
              onChange={(event) => onChange({ [key]: event.target.value.split('\n') })}
            />
          </TextField>
        ))}
      </div>
      <h3 className="pt-2 text-title-sm">공사비에 영향을 주는 조건</h3>
      <ItemList
        name="항목"
        items={price.factors}
        max={8}
        blank={() => ({ title: '', body: '' })}
        onChange={(factors) => onChange({ factors })}
      >
        {(factor, replace) => (
          <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
            <TextField label="이름" required>
              <Input
                value={factor.title}
                maxLength={20}
                onChange={(event) => replace({ title: event.target.value })}
              />
            </TextField>
            <TextField label="설명" required>
              <Input
                value={factor.body}
                maxLength={120}
                onChange={(event) => replace({ body: event.target.value })}
              />
            </TextField>
          </div>
        )}
      </ItemList>
    </AdminSection>
  )
}
