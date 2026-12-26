import { expect, it } from 'vitest'
import { draftFrom, errorsAt, parseDraft, sheetRows } from '@/services/app/page/contact/draft'

it.each(['all', 'part', 'restore'])('문의서에 선택한 사무실과 평수, 공사 범위(%s), 참고 사례를 유지한다', (scope) => {
  const draft = draftFrom(new URLSearchParams({ space: '사무실', size: '32', scope, work: 'office' }))
  expect(draft).toMatchObject({ space: '사무실', size: 32, scope, workId: 'office' })
  expect(errorsAt(draft, 0)).toEqual({ floor: '현장 층수를 선택해 주세요.' })
  const result = parseDraft({
    ...draft, floor: '1층', dateUnknown: true, workHours: '모름', built: '2009년부터',
    asbestosReport: '없음', area: '서울 금천구', phone: '01000000000', agreed: true,
  })
  expect(result.success).toBe(true)
  if (!result.success) return
  expect(sheetRows(result.data)).toContainEqual(['건축 시기', '2009년부터'])
  expect(sheetRows(result.data)).toContainEqual(['철거 완료 희망일', '미정'])
})
