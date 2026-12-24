'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, PhotoSteps } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'

const { size, sizeUnit, days, tasks } = siteCopy.work
const digits = (value: string) => value.replace(/\D/g, '').slice(0, 4)

export function WorkForm({ work }: { work: WorkView | null }) {
  const [title, setTitle] = useState(work?.title ?? '')
  const [area, setArea] = useState(work?.area ?? '')
  const [space, setSpace] = useState(work?.space ?? '')
  const [sizeText, setSizeText] = useState(work ? String(work.size) : '')
  const [daysText, setDaysText] = useState(work ? String(work.days) : '')
  const [summary, setSummary] = useState(work?.summary ?? '')
  const [taskText, setTaskText] = useState(work?.tasks.join('\n') ?? '')
  const [photos, setPhotos] = useState<WorkInput['photos']>(work?.photos ?? [])
  const [published, setPublished] = useState(work?.published ?? true)
  const [error, setError] = useState<string | null>(null)
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse({
      title,
      area,
      space,
      size: Number(sizeText),
      days: Number(daysText),
      summary,
      tasks: taskText.split('\n').map((task) => task.trim()).filter(Boolean),
      photos,
      published,
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="사진" description="첫 장이 전, 마지막 장이 후로 비교돼요.">
        <PhotoSteps steps={photos} max={8} onChange={setPhotos} />
      </AdminSection>
      <AdminSection title="내용">
        <TextField label="제목" required>
          <Input value={title} maxLength={40} onChange={(event) => setTitle(event.target.value)} />
        </TextField>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="지역" required>
            <Input value={area} maxLength={20} onChange={(event) => setArea(event.target.value)} />
          </TextField>
          <TextField label="공간" required>
            <Input value={space} maxLength={12} onChange={(event) => setSpace(event.target.value)} />
          </TextField>
          <TextField label={`${size} (${sizeUnit})`} required>
            <Input
              value={sizeText}
              inputMode="numeric"
              onChange={(event) => setSizeText(digits(event.target.value))}
            />
          </TextField>
          <TextField label={`${days} (일)`} required>
            <Input
              value={daysText}
              inputMode="numeric"
              onChange={(event) => setDaysText(digits(event.target.value))}
            />
          </TextField>
        </div>
        <TextField label="설명" required>
          <Textarea
            value={summary}
            maxLength={300}
            onChange={(event) => setSummary(event.target.value)}
          />
        </TextField>
        <TextField label={tasks} helperText="한 줄에 하나씩 적어 주세요." required>
          <Textarea value={taskText} onChange={(event) => setTaskText(event.target.value)} />
        </TextField>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch checked={published} onCheckedChange={setPublished} />
        </label>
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
