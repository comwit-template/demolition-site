import type { WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface WorkAPI {
  /** 공개한 시공 사례. 최근 순서. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  /** 없거나 숨긴 사례는 null. */
  find: (id: string) => Promise<WorkView | null>
}
