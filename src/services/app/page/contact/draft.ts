import {
  formatDate,
  formatSize,
  inquirySchema,
  scopes,
  siteCopy,
  type InquiryInput,
  type Scope,
} from '@/lib/site'

const { form } = siteCopy

/** 적는 중인 문의. 아직 고르지 않은 것은 null 이다. */
export type Draft = {
  space: string | null
  size: number | null
  sizeUnknown: boolean
  scope: Scope | null
  floor: string | null
  elevator: string | null
  wantedDate: string
  dateUnknown: boolean
  workHours: string | null
  built: string | null
  asbestosReport: string | null
  area: string
  phone: string
  message: string
  agreed: boolean
  workId: string | null
}
export type Field = Exclude<keyof Draft, 'sizeUnknown' | 'dateUnknown' | 'workId'>
export type Errors = Partial<Record<Field, string>>
export type StepProps = {
  draft: Draft
  errors: Errors
  onChange(change: Partial<Draft>): void
}

/** 단계마다 묻는 것. 화면에 나오는 순서와 같다. */
export const STEP_FIELDS: Field[][] = [
  ['space', 'size', 'scope', 'floor', 'elevator'],
  ['wantedDate', 'workHours', 'built', 'asbestosReport'],
  ['area', 'phone', 'message', 'agreed'],
]

/** 첫 화면, 비용 안내, 사례에서 고른 조건을 이어받는다. */
export function draftFrom(params: URLSearchParams): Draft {
  const size = Number(params.get('size')?.match(/^\d{1,4}$/)?.[0]) || null
  const work = params.get('work')
  return {
    space: inquirySchema.shape.space.safeParse(params.get('space')).data ?? null,
    size,
    sizeUnknown: false,
    scope: scopes.find((scope) => scope === params.get('scope')) ?? null,
    floor: null,
    elevator: null,
    wantedDate: '',
    dateUnknown: false,
    workHours: null,
    built: null,
    asbestosReport: null,
    area: '',
    phone: '',
    message: '',
    agreed: false,
    workId: inquirySchema.shape.workId.safeParse(work).data ?? null,
  }
}

const GROUND = form.floor.options[1]
export const asksElevator = (floor: string | null) => floor !== null && floor !== GROUND

export const parseDraft = ({ sizeUnknown, dateUnknown, ...draft }: Draft) =>
  inquirySchema.safeParse({
    ...draft,
    size: sizeUnknown ? null : (draft.size ?? undefined),
    elevator: asksElevator(draft.floor) ? (draft.elevator ?? undefined) : null,
    wantedDate: dateUnknown ? null : draft.wantedDate || undefined,
  })

/** 이 단계에서 고치거나 채울 것. */
export function errorsAt(draft: Draft, step: number): Errors {
  const parsed = parseDraft(draft)
  if (parsed.success) return {}
  const errors: Errors = {}
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as Field
    if (STEP_FIELDS[step].includes(field)) errors[field] ??= issue.message
  }
  return errors
}

/** 견적서처럼 보여 주는 줄. 보낸 뒤에도 같은 줄을 쓴다. */
export const sheetRows = (input: Omit<InquiryInput, 'area' | 'phone' | 'message' | 'agreed' | 'workId'>) =>
  [
    [form.space, input.space],
    [form.size.label, input.size ? formatSize(input.size) : form.size.unknown],
    [form.scope, siteCopy.scopes[input.scope]],
    [
      siteCopy.work.floor,
      [input.floor, input.elevator && `엘리베이터 ${input.elevator}`].filter(Boolean).join(', '),
    ],
    [form.date.label, input.wantedDate ? formatDate(input.wantedDate) : form.date.unknown],
    [form.hours.label, input.workHours],
    [form.built.label, input.built],
    [form.asbestos.label, input.asbestosReport],
  ] as const
