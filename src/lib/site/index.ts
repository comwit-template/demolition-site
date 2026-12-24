import { z } from 'zod'
import { siteCopy } from './copy'

export { siteCopy } from './copy'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const staged = z.object({ label: line(12), image: photoSchema })

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 영업시간. 맨 아래에 나온다. 비우면 나오지 않는다. */
    hours: z.string().trim().max(40, '40자까지 쓸 수 있어요.'),
    /** 시공하는 지역. 첫 화면과 맨 아래에 나온다. */
    area: line(40),
  }),
  hero: z.object({
    /** 첫 화면의 큰 글씨 두 줄. */
    headline: z.tuple([line(8), line(8)]),
    /** 순서대로 넘어가는 사진. */
    stages: z.array(staged).min(2).max(4),
  }),
  services: z
    .array(
      z.object({
        title: line(16),
        body: line(200),
        items: z.array(line(24)).max(8),
        image: photoSchema,
      }),
    )
    .min(1)
    .max(6),
  consult: z.object({ label: line(16), title: line(50), body: line(240) }),
  contact: z.object({ title: line(20), body: line(60) }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  area: line(20),
  space: line(12),
  size: z.number().int().positive().max(9999),
  days: z.number().int().positive().max(365),
  summary: line(300),
  tasks: z.array(line(30)).min(1, '작업한 것을 하나 이상 적어 주세요.').max(10),
  photos: z.array(staged).min(2, '전과 후 사진이 한 장씩은 있어야 해요.').max(8),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 목록에 쓰는 한 줄. 예: 서울 마포구 · 카페 · 18평 */
export const workLine = (work: Pick<WorkInput, 'area' | 'space' | 'size'>) =>
  [work.area, work.space, work.size + siteCopy.work.sizeUnit].join(' · ')

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

export const inquirySchema = z.object({
  area: z.string().trim().min(2, '지역을 적어 주세요.').max(60, '60자까지 쓸 수 있어요.'),
  space: z.enum(siteCopy.form.space.options, '공간을 골라 주세요.'),
  /** null 은 모른다는 답이다. */
  size: z.number('평수를 적거나 모른다고 골라 주세요.').int().min(1).max(9999).nullable(),
  timing: z.enum(siteCopy.form.timing.options, '시기를 골라 주세요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  agreed: z.literal(true, '동의가 필요해요.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
