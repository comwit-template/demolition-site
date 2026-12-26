'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/lib/components/ui/select'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { scopes, siteCopy, workSchema, type Scope, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, PhotoSteps } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'
import { CoverFields, fromCoverDraft, toCoverDraft } from './cover-fields'

const words = siteCopy.work
const digits = (value: string, length = 4) => value.replace(/\D/g, '').slice(0, length)
const lines = (value: string) =>
  value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

/** 적는 동안의 값. 숫자와 여러 줄은 글자로 들고 있다가 저장할 때 바꾼다. */
const start = (work: WorkView | null) => ({
  title: work?.title ?? '',
  area: work?.area ?? '',
  space: work?.space ?? '',
  size: work ? String(work.size) : '',
  days: work ? String(work.days) : '',
  price: work?.price ? String(work.price) : '',
  costIncludes: work?.costIncludes ?? '',
  costExtras: work?.costExtras ?? '',
  floor: work?.floor ?? '',
  elevator: work?.elevator ?? null,
  scope: work?.scope ?? ('all' as Scope),
  summary: work?.summary ?? '',
  tasks: work?.tasks.join('\n') ?? '',
  kept: work?.kept.join('\n') ?? '',
  photos: work?.photos ?? ([] as WorkInput['photos']),
  cover: toCoverDraft(work?.cover ?? null),
  featured: work?.featured ?? false,
  published: work?.published ?? true,
})

export function WorkForm({ work }: { work: WorkView | null }) {
  const [draft, setDraft] = useState(() => start(work))
  const [error, setError] = useState<string | null>(null)
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))
  const change = (next: Partial<typeof draft>) => setDraft((current) => ({ ...current, ...next }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse({
      ...draft,
      size: Number(draft.size),
      days: Number(draft.days),
      price: Number(draft.price) || null,
      tasks: lines(draft.tasks),
      kept: lines(draft.kept),
      cover: fromCoverDraft(draft.cover),
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  const number = (key: 'size' | 'days' | 'price', label: string, unit: string, helperText?: string) => (
    <TextField label={`${label} (${unit})`} required={key !== 'price'} helperText={helperText}>
      <Input
        value={draft[key]}
        inputMode="numeric"
        onChange={(event) => change({ [key]: digits(event.target.value, key === 'price' ? 6 : 4) })}
      />
    </TextField>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="사진" description="첫 장에는 철거 전, 마지막 장에는 철거 후 사진을 등록해 주세요.">
        <PhotoSteps steps={draft.photos} max={8} onChange={(photos) => change({ photos })} />
      </AdminSection>

      <AdminSection title="내용">
        <TextField label="제목" required>
          <Input
            value={draft.title}
            maxLength={40}
            onChange={(event) => change({ title: event.target.value })}
          />
        </TextField>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="지역" required>
            <Input
              value={draft.area}
              maxLength={20}
              onChange={(event) => change({ area: event.target.value })}
            />
          </TextField>
          <TextField label="업종" required>
            <Select value={draft.space} onValueChange={(space) => change({ space })}>
              <SelectTrigger className="w-full" aria-label="업종">
                <SelectValue placeholder="고르기" />
              </SelectTrigger>
              <SelectContent>
                {[...new Set([...siteCopy.spaces, ...(work ? [work.space] : [])])].map((space) => (
                  <SelectItem key={space} value={space}>
                    {space}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </TextField>
          {number('size', words.size, words.sizeUnit)}
          {number('days', words.days, '일')}
          {number(
            'price',
            words.price,
            '만원',
            '비워 두면 공사비를 공개하지 않고 비교 대상에서도 제외합니다.',
          )}
          <TextField label="층" helperText="예: 1층, 지하 1층">
            <Input
              value={draft.floor}
              maxLength={20}
              onChange={(event) => change({ floor: event.target.value })}
            />
          </TextField>
        </div>
        {Number(draft.price) > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="공사비에 포함한 작업">
              <Input
                value={draft.costIncludes}
                maxLength={100}
                onChange={(event) => change({ costIncludes: event.target.value })}
              />
            </TextField>
            <TextField label="별도 비용과 조건">
              <Input
                value={draft.costExtras}
                maxLength={100}
                onChange={(event) => change({ costExtras: event.target.value })}
              />
            </TextField>
          </div>
        ) : null}
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <div className="space-y-1.5">
            <p className="text-label font-semibold">엘리베이터</p>
            <SegmentedControl<string>
              aria-label="엘리베이터"
              value={String(draft.elevator)}
              onValueChange={(value) => change({ elevator: value === 'null' ? null : value === 'true' })}
              options={[
                { label: '있음', value: 'true' },
                { label: '없음', value: 'false' },
                { label: '적지 않음', value: 'null' },
              ]}
            />
          </div>
          <div className="space-y-1.5">
            <p className="text-label font-semibold">공사 범위</p>
            <SegmentedControl<Scope>
              aria-label="공사 범위"
              value={draft.scope}
              onValueChange={(scope) => change({ scope })}
              options={scopes.map((value) => ({ value, label: siteCopy.scopes[value] }))}
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={words.tasks} helperText="한 줄에 하나씩, 10개까지 적어 주세요." required>
            <Textarea
              className="min-h-32"
              value={draft.tasks}
              onChange={(event) => change({ tasks: event.target.value })}
            />
          </TextField>
          <TextField label={words.kept} helperText="한 줄에 하나씩, 6개까지 적어 주세요.">
            <Textarea
              className="min-h-32"
              value={draft.kept}
              onChange={(event) => change({ kept: event.target.value })}
            />
          </TextField>
        </div>
        <TextField label="주요 작업 내용" required>
          <Textarea
            value={draft.summary}
            maxLength={300}
            onChange={(event) => change({ summary: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="공개 설정">
        <label className="flex items-center justify-between gap-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch checked={draft.published} onCheckedChange={(published) => change({ published })} />
        </label>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          <span>
            첫 화면에 표시
            <span className="mt-0.5 block font-normal text-muted-foreground">
              기존 대표 사례를 이 사례로 교체합니다.
            </span>
          </span>
          <Switch checked={draft.featured} onCheckedChange={(featured) => change({ featured })} />
        </label>
        {draft.featured ? <CoverFields cover={draft.cover} onChange={(cover) => change({ cover })} /> : null}
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
