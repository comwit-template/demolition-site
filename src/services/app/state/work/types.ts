import type { Query } from '@comwit/state'
import type { WorkBrief, WorkFilter, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export type WorkListArgs = WorkFilter & PageRequest
export type WorkState = {
  list: Query<Pageable<WorkView>, WorkListArgs>
  detail: Query<WorkView | null, string, WorkView>
  featured: Query<WorkView | null>
  briefs: Query<WorkBrief[]>
  /** 목록에서 고른 업종과 평수. */
  filter: WorkFilter
  page: number
}
export type WorkActions = {
  setPage(page: number): void
  /** 고른 것을 바꾸고 첫 쪽부터 다시 본다. */
  narrow(change: Partial<WorkFilter>): void
}
