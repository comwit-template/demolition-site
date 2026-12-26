import { z } from 'zod'
import { siteCopy } from './copy'
import { formatPhone, formatSize } from './format'

export { siteCopy } from './copy'
export * from './format'
export * from './similar'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '필수 항목을 입력해 주세요.')
    .max(max, `${max}자까지 입력할 수 있습니다.`)
/** 비우면 화면에 나오지 않는 칸. */
const optional = (max: number) => z.string().trim().max(max, `${max}자까지 입력할 수 있습니다.`)
const phoneNumber = /^[0-9-]*$/
const PHONE_ERROR = '전화번호에는 숫자와 하이픈만 입력해 주세요.'

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소를 확인해 주세요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const staged = z.object({ label: line(12), image: photoSchema })
const titled = z.object({ title: line(20), body: line(120) })

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(phoneNumber, PHONE_ERROR),
    /** 사진을 문자로 받을 번호. 비우면 전화번호를 쓴다. */
    sms: optional(20).regex(phoneNumber, PHONE_ERROR),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    hours: optional(40),
    /** 다니는 지역. */
    area: line(60),
  }),
  /** 등록 정보. 비워 두면 화면 어디에도 나오지 않는다. */
  records: z.object({
    licenseName: optional(40),
    licenseNumber: optional(40),
    wasteName: optional(40),
    wasteNumber: optional(40),
  }),
  hero: z.object({ title: line(28), body: optional(60) }),
  services: z
    .array(
      z.object({
        title: line(16),
        body: line(200),
        items: z.array(line(24)).max(8),
        image: photoSchema.nullable(),
      }),
    )
    .min(1)
    .max(10),
  /** 공사하는 날의 순서. */
  steps: z.array(titled.extend({ image: photoSchema.nullable() })).max(6),
  price: z.object({
    /** 비슷한 현장 금액을 보일지. */
    showSimilar: z.boolean(),
    basis: optional(80).optional(),
    included: z.array(line(40)).max(8),
    excluded: z.array(line(40)).max(8),
    factors: z.array(titled).max(8),
  }),
  grant: z.object({ show: z.boolean(), title: line(30), body: line(160) }),
  faq: z.array(z.object({ question: line(60), answer: line(300) })).max(10),
  about: z.object({ body: line(400), team: photoSchema.nullable(), tools: photoSchema.nullable() }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const scopes = Object.keys(siteCopy.scopes) as [Scope, ...Scope[]]
export type Scope = keyof typeof siteCopy.scopes
export type SizeBand = keyof typeof siteCopy.sizeBands

const pair = z.object({ before: photoSchema, after: photoSchema })
export type PhotoPair = z.infer<typeof pair>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z.object({
  title: line(40),
  area: line(20),
  space: line(12),
  size: z.number().int().positive('평수를 적어 주세요.').max(9999),
  days: z.number().int().positive('공사 기간을 적어 주세요.').max(365),
  /** 만 원 단위. null 이면 어디에도 금액이 나오지 않는다. */
  price: z.number().int().positive().max(999999).nullable(),
  costIncludes: optional(100),
  costExtras: optional(100),
  floor: optional(20),
  /** null 은 1층처럼 묻지 않아도 되는 곳이다. */
  elevator: z.boolean().nullable(),
  scope: z.enum(scopes),
  summary: line(300),
  tasks: z.array(line(30)).min(1, '철거 항목을 하나 이상 입력해 주세요.').max(10),
  kept: z.array(line(30)).max(6),
  photos: z.array(staged).min(2, '철거 전후 사진을 한 장씩 등록해 주세요.').max(8),
  /** 첫 화면에만 쓰는 사진. PC는 12:7, 휴대폰은 4:5. 없으면 위 사진을 자리에 맞춰 쓴다. */
  cover: z.object({ wide: pair.nullable(), tall: pair.nullable() }).nullable(),
  /** 첫 화면에 쓰는 사례. 한 곳만 켜진다. */
  featured: z.boolean(),
  published: z.boolean(),
})
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 카드와 금액 계산에 쓰는 만큼. 사진은 전과 후 두 장이다. */
export type WorkBrief = Pick<
  WorkView,
  'id' | 'title' | 'area' | 'space' | 'size' | 'days' | 'price' | 'scope' | 'photos'
>
export const toBrief = (work: WorkView): WorkBrief => ({
  id: work.id,
  title: work.title,
  area: work.area,
  space: work.space,
  size: work.size,
  days: work.days,
  price: work.price,
  scope: work.scope,
  photos: [work.photos[0], work.photos.at(-1)!],
})

export type WorkFilter = { space: string | null; band: SizeBand | null }

/** 카페 · 18평 */
export const workLine = ({ space, size }: Pick<WorkInput, 'space' | 'size'>) =>
  `${space} · ${formatSize(size)}`

export const PHOTO_LIMIT = 8
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

const { form } = siteCopy
export const inquirySpaces = [...siteCopy.spaces, siteCopy.otherSpace] as const

export const inquirySchema = z.object({
  space: z.enum(inquirySpaces, '업종을 골라 주세요.'),
  /** null 은 모른다는 답이다. */
  size: z.number('평수를 입력하거나 ‘평수 모름’을 선택해 주세요.').int().min(1).max(9999).nullable(),
  scope: z.enum(scopes, '공사 범위를 선택해 주세요.'),
  floor: z.enum(form.floor.options, '현장 층수를 선택해 주세요.'),
  /** 1층은 묻지 않아 null 이다. */
  elevator: z.enum(form.elevator.options, '엘리베이터가 있는지 골라 주세요.').nullable(),
  /** YYYY-MM-DD. null 은 아직 안 정했다는 답이다. */
  wantedDate: z
    .string('철거 완료 희망일을 입력하거나 ‘미정’을 선택해 주세요.')
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable(),
  workHours: z.enum(form.hours.options, '작업할 수 있는 시간을 골라 주세요.'),
  built: z.enum(form.built.options, '건축 시기를 선택해 주세요.'),
  asbestosReport: z.enum(form.asbestos.options, '석면 조사 결과서 유무를 선택해 주세요.'),
  area: z.string().trim().min(2, '현장 지역을 두 글자 이상 입력해 주세요.').max(60, '60자까지 입력할 수 있습니다.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  message: z.string().trim().max(500, '500자까지 입력할 수 있습니다.'),
  agreed: z.literal(true, '개인정보 수집과 이용에 동의해 주세요.'),
  /** 보고 온 사례. */
  workId: workId.nullable(),
})
export type InquiryInput = z.infer<typeof inquirySchema>

/** 앞의 값은 DB에 저장된다. new, talking, done 은 처음부터 쓰던 값이라 이름을 바꾸지 않는다. */
export const inquiryStatuses = {
  new: '새 문의',
  talking: '전화 상담',
  visit: '방문 예정',
  quoted: '견적 발송',
  won: '계약',
  done: '상담 종료',
} as const
export type InquiryStatus = keyof typeof inquiryStatuses

export const inquiryNoteSchema = z.object({
  /** YYYY-MM-DDTHH:mm. 비우면 잡지 않은 것이다. */
  visitAt: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/)]),
  memo: z.string().trim().max(1000, '1,000자까지 입력할 수 있습니다.'),
})
export type InquiryNote = z.infer<typeof inquiryNoteSchema>
