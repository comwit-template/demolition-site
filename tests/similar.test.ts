import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  findRelated,
  findSimilar,
  formatDays,
  formatPriceRange,
  toBrief,
  type WorkBrief,
} from '@/lib/site'

// 견본을 업체 사례로 바꿔도 깨지지 않게, 계산은 여기 적은 사례로만 본다.
const row = (id: string, space: string, size: number, days: number, price: number | null, scope: WorkBrief['scope'] = 'all') =>
  toBrief({ ...sampleData.works[0], id, space, size, days, price, scope })
const works = [
  row('cafe', '카페', 18, 3, 430),
  row('restaurant', '음식점', 24, 4, 620),
  row('office', '사무실', 32, 3, 520),
  row('salon', '미용실', 15, 2, 310),
  row('academy', '학원', 40, 4, 680),
  row('storefront', '매장', 12, 1, 140, 'part'),
  row('pub', '음식점', 28, 5, 740),
  row('clinic', '병원', 52, 7, 1350, 'restore'),
  row('gym', '매장', 66, 5, 1180),
  row('snack', '음식점', 9, 1, 190),
]
const ids = (found: ReturnType<typeof findSimilar>) => found?.works.map((work) => work.id)
const find = (space: string, size: number | null, scope: WorkBrief['scope'] = 'all', from = works) =>
  findSimilar(from, { space, size, scope })

it('업종 묶음과 범위가 같고 평수가 가까운 세 곳에서 금액을 낸다', () => {
  const cafe = find('카페', 18)!
  expect(ids(cafe)).toEqual(['cafe', 'restaurant', 'pub'])
  expect(cafe).toMatchObject({ price: [430, 740], days: [3, 5], sameSpaces: true })
  expect(`${formatPriceRange(cafe.price)} · ${formatDays(cafe.days)}`).toBe('430만–740만원 · 3–5일')

  const office = find('사무실', 32)!
  expect(ids(office)).toEqual(['office', 'academy'])
  expect(office).toMatchObject({ price: [520, 680], days: [3, 4], sameSpaces: true })
})

it('같은 묶음이 두 곳이 안 되면 평수만으로 찾는다', () => {
  const salon = find('미용실', 15)!
  expect(ids(salon)).toEqual(['salon', 'cafe', 'snack'])
  expect(salon).toMatchObject({ price: [190, 430], days: [1, 3], sameSpaces: false })
})

it('두 곳이 안 되거나, 일부만이거나, 평수를 모르면 금액을 내지 않는다', () => {
  expect(find('병원', 52, 'restore')).toBeNull()
  expect(find('매장', 12, 'part')).toBeNull()
  expect(find('카페', null)).toBeNull()
  expect(find('카페', 1)).toBeNull()
  expect(find('카페', 9999)).toBeNull()
  expect(find('카페', 18, 'all', [])).toBeNull()
})

it('금액을 비운 사례는 세지 않는다', () => {
  const hidden = works.map((work) => (work.id === 'cafe' ? { ...work, price: null } : work))
  expect(ids(find('카페', 18, 'all', hidden))).toEqual(['restaurant', 'pub'])
  expect(findRelated(hidden, hidden[1]).map((work) => work.id)).toContain('cafe')
})

it('이어 보여 줄 사례는 자기를 빼고 가까운 업종부터 세 곳이다', () => {
  expect(findRelated(works, works[0]).map((work) => work.id)).toEqual(['restaurant', 'snack', 'pub'])
})
