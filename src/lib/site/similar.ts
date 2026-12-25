import { siteCopy } from './copy'
import type { Scope, WorkBrief } from './index'

export type Condition = {
  space: string
  /** null 은 평수를 모른다는 뜻이다. */
  size: number | null
  scope: Scope
}
export type Similar = {
  works: (WorkBrief & { price: number })[]
  /** 만 원 단위의 가장 낮은 금액과 높은 금액. */
  price: [number, number]
  days: [number, number]
  /** 업종 묶음까지 같은 현장인지. false 면 평수만 비슷하다. */
  sameSpaces: boolean
}

/** 한두 곳의 금액을 시세처럼 보이지 않게, 두 곳은 있어야 범위를 보인다. */
const LEAST = 2
const MOST = 3

const groupOf = (space: string): readonly string[] =>
  siteCopy.spaceGroups.find((group) => (group as readonly string[]).includes(space)) ?? [space]

/** 평수가 0.6배에서 1.6배 사이인지. 정수로 비교해 경계가 흔들리지 않는다. */
const nearSize = (size: number, wanted: number) => size * 10 >= wanted * 6 && size * 10 <= wanted * 16

const range = (values: number[]): [number, number] => [Math.min(...values), Math.max(...values)]

/**
 * 공개한 사례에서 조건이 비슷한 곳을 세 곳까지 찾는다. 단가를 곱해 만든 금액은 쓰지 않는다.
 * 두 곳이 안 되거나, 일부만 철거하거나, 평수를 모르면 null 이다.
 */
export function findSimilar(works: WorkBrief[], { space, size, scope }: Condition): Similar | null {
  if (scope === 'part' || !size) return null
  const near = works
    .filter((work): work is WorkBrief & { price: number } => work.price !== null)
    .filter((work) => work.scope === scope && nearSize(work.size, size))
    .toSorted((a, b) => Math.abs(a.size - size) - Math.abs(b.size - size))
  const group = groupOf(space)
  const same = near.filter((work) => group.includes(work.space))
  const sameSpaces = same.length >= LEAST
  const found = (sameSpaces ? same : near).slice(0, MOST)
  if (found.length < LEAST) return null
  return {
    works: found,
    price: range(found.map((work) => work.price)),
    days: range(found.map((work) => work.days)),
    sameSpaces,
  }
}

/** 사례 상세 아래에 이어 보여 줄 곳. 금액이 없어도 나온다. */
export function findRelated(works: WorkBrief[], current: Pick<WorkBrief, 'id' | 'space' | 'size'>) {
  const group = groupOf(current.space)
  const far = (work: WorkBrief) =>
    Math.abs(work.size - current.size) + (group.includes(work.space) ? 0 : 1000)
  return works
    .filter((work) => work.id !== current.id)
    .toSorted((a, b) => far(a) - far(b))
    .slice(0, MOST)
}
