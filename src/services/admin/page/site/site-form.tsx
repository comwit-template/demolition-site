'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { FaqList } from './faq-list'
import { PriceSection } from './price-section'
import { ServiceList } from './service-list'
import { StepList } from './step-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['sms', '문자 수신 번호'],
  ['email', '이메일'],
  ['area', '시공 지역'],
  ['hours', '영업시간'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const
const OPTIONAL = ['sms', 'email', 'hours']
const RECORDS = [
  ['licenseName', '건설업 등록 업종'],
  ['licenseNumber', '건설업 등록 번호'],
  ['wasteName', '폐기물 처리 업체'],
  ['wasteNumber', '폐기물 처리 업체 허가번호'],
] as const

const filled = (lines: string[]) => lines.filter((item) => item.trim())

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, records, hero, grant, about, price } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'records' | 'hero' | 'price' | 'grant' | 'about'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      services: draft.services.map((service) => ({ ...service, items: filled(service.items) })),
      price: { ...price, included: filled(price.included), excluded: filled(price.excluded) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection
        title="첫 화면"
        description={`${siteCopy.nav.works}에서 ‘첫 화면에 표시’를 선택한 사례의 전후 사진을 사용합니다.`}
      >
        <TextField label="제목" required>
          <Input
            value={hero.title}
            maxLength={28}
            onChange={(event) => patch('hero', { title: event.target.value })}
          />
        </TextField>
        <TextField label="한 줄 설명" helperText="비워 두면 시공 지역과 영업시간을 표시합니다.">
          <Input
            value={hero.body}
            maxLength={60}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!OPTIONAL.includes(key)}
              helperText={key === 'sms' ? '비워 두면 대표 전화번호를 사용합니다.' : undefined}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title="등록 정보" description="입력한 항목만 홈페이지에 표시합니다.">
        <div className="grid gap-4 sm:grid-cols-2">
          {RECORDS.map(([key, label]) => (
            <TextField key={key} label={label}>
              <Input
                value={records[key]}
                maxLength={40}
                onChange={(event) => patch('records', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title={siteCopy.nav.services}>
        <ServiceList
          services={draft.services}
          onChange={(services) => setDraft((current) => ({ ...current, services }))}
        />
      </AdminSection>

      <PriceSection price={price} onChange={(change) => patch('price', change)} />

      <AdminSection title="철거 작업 순서">
        <StepList
          steps={draft.steps}
          photo={draft.services[0].image}
          onChange={(steps) => setDraft((current) => ({ ...current, steps }))}
        />
      </AdminSection>

      <AdminSection title="지원금 안내">
        <label className="flex items-center justify-between gap-4 text-body-sm font-semibold">
          홈에 보이기
          <Switch checked={grant.show} onCheckedChange={(show) => patch('grant', { show })} />
        </label>
        <TextField label="제목" required>
          <Input
            value={grant.title}
            maxLength={30}
            onChange={(event) => patch('grant', { title: event.target.value })}
          />
        </TextField>
        <TextField label="글" required>
          <Textarea
            value={grant.body}
            maxLength={160}
            onChange={(event) => patch('grant', { body: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="자주 묻는 질문">
        <FaqList
          faq={draft.faq}
          onChange={(faq) => setDraft((current) => ({ ...current, faq }))}
        />
      </AdminSection>

      <AdminSection title={siteCopy.nav.about}>
        <TextField label="소개" required>
          <Textarea
            className="min-h-28"
            value={about.body}
            maxLength={400}
            onChange={(event) => patch('about', { body: event.target.value })}
          />
        </TextField>
        <div className="grid grid-cols-2 gap-4">
          {(
            [
              ['team', '팀 사진', 'aspect-[3/2]'],
              ['tools', '장비 사진', 'aspect-[4/3]'],
            ] as const
          ).map(([key, label, shape]) => (
            <div key={key} className="space-y-1.5">
              <p className="text-label font-semibold">{label}</p>
              <PhotoField
                label={label}
                image={about[key]}
                shape={shape}
                onChange={(image) => patch('about', { [key]: image })}
              />
              {about[key] ? (
                <Button variant="ghost" size="sm" onClick={() => patch('about', { [key]: null })}>
                  사진 삭제
                </Button>
              ) : null}
            </div>
          ))}
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
