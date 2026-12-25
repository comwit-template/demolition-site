'use client'

import { findSimilar, type Condition, type Similar } from '@/lib/site'
import { useWork } from '@/services/app/state/work'
import { useContent } from './use-content'

/** 고른 조건과 비슷한 공개 사례. 관리자에서 금액 안내를 끄면 언제나 null 이다. */
export function useSimilar(condition: Condition): Similar | null {
  const { price } = useContent()
  const work = useWork((state) => ({ briefs: state.briefs.suspend() }))
  return price.showSimilar ? findSimilar(work.briefs.data, condition) : null
}

/** 조건을 채워 여는 주소. */
export function conditionQuery({ space, size, scope }: Partial<Condition>, workId?: string) {
  const query = new URLSearchParams()
  if (space) query.set('space', space)
  if (size) query.set('size', String(size))
  if (scope) query.set('scope', scope)
  if (workId) query.set('work', workId)
  return query.size ? `?${query}` : ''
}
