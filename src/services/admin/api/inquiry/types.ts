import type { ImageAsset } from '@/lib/image'
import type { InquiryNote, InquiryStatus } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminInquiryAPI {
  findAll: (filter: InquiryFilter, pageable: PageRequest) => Promise<InquiryList>
  setStatus: (id: string, status: InquiryStatus) => Promise<void>
  /** 방문 날짜와 내부 메모를 적는다. */
  saveNote: (id: string, note: InquiryNote) => Promise<void>
  /** 문의와 올린 사진을 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type InquiryFilter = { status: InquiryStatus | null }
export type InquiryList = Pageable<InquiryItem> & { counts: Record<InquiryStatus, number> }
export type InquiryItem = {
  id: string
  area: string
  space: string
  sizeLabel: string
  scopeLabel: string
  /** 3층 이상, 엘리베이터 있음 */
  floorLabel: string
  /** 비워야 하는 날. 2027. 1. 15. */
  dateLabel: string
  workHours: string
  built: string
  asbestosReport: string
  message: string
  phone: string
  /** 보고 온 사례. */
  work: { id: string; title: string } | null
  note: InquiryNote
  photos: ImageAsset[]
  status: InquiryStatus
  /** 3시간 전 */
  createdLabel: string
  /** 2026. 12. 24. 13:05 */
  createdAtLabel: string
}
