import type { WorkInput, WorkView } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminWorkAPI {
  /** 숨긴 사례까지 모두. */
  findAll: (pageable: PageRequest) => Promise<Pageable<WorkView>>
  find: (id: string) => Promise<WorkView | null>
  /** id 가 null 이면 새로 등록한다. */
  save: (id: string | null, input: WorkInput) => Promise<string>
  /** 목록에서 한 칸 앞(-1)이나 뒤(1)로 옮긴다. */
  move: (id: string, step: -1 | 1) => Promise<void>
  remove: (id: string) => Promise<void>
}
