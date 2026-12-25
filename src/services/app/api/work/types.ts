import type { WorkBrief, WorkFilter, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 현장 사례. 관리자가 정한 순서. */
  findAll: (filter: WorkFilter, pageable: PageRequest) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 사례는 null. */
  find: (id: string) => Promise<WorkView | null>
  /** 첫 화면에 쓰는 사례. 공개한 사례가 하나도 없으면 null. */
  findFeatured: () => Promise<WorkView | null>
  /** 비슷한 현장과 금액표에 쓰는 만큼만 담은 공개 사례 모두. */
  findBriefs: () => Promise<WorkBrief[]>
}
