import { siteCopy } from './copy'

const comma = (value: number) => value.toLocaleString('ko-KR')
const { sizeUnit } = siteCopy.work

/** 1350 → 1,350만원 */
export const formatPrice = (price: number) => `${comma(price)}만원`
/** [430, 740] → 430만–740만원 */
export const formatPriceRange = ([low, high]: [number, number]) =>
  low === high ? formatPrice(low) : `${comma(low)}만–${formatPrice(high)}`
/** [3, 5] → 3–5일 */
export const formatDays = ([low, high]: [number, number]) => (low === high ? `${low}일` : `${low}–${high}일`)
export const formatSize = (size: number) => comma(size) + sizeUnit

/** 6층, 엘리베이터 있음 */
export const formatFloor = ({ floor, elevator }: { floor: string; elevator: boolean | null }) =>
  [floor, elevator === null ? '' : `엘리베이터 ${elevator ? '있음' : '없음'}`].filter(Boolean).join(', ')

/** 2027-01-15 → 2027. 1. 15. */
export const formatDate = (date: string) => date.split('-').map(Number).join('. ') + '.'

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
