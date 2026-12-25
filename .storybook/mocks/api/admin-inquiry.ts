import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

/** 견본 사례가 바뀌어도 있는 사진으로 채운다. */
const photosOf = (index: number) =>
  sampleData.works[index % sampleData.works.length].photos.slice(0, 2).map((photo) => photo.image)

// 연락처는 모두 자리표시다. 보고 온 사례는 견본에서 골라 쓴다.
const seen = (index: number) => {
  const { id, title } = sampleData.works[index % sampleData.works.length]
  return { id, title }
}
const blank: InquiryItem = {
  id: '', status: 'new', space: '', sizeLabel: '평수 모름', scopeLabel: '전체', area: '',
  floorLabel: '1층', dateLabel: '아직 안 정함', workHours: '낮', built: '모름', asbestosReport: '모름',
  message: '', phone: '010-0000-0000', photos: [], work: null, note: { visitAt: '', memo: '' },
  createdLabel: '', createdAtLabel: '',
}
const samples = (): InquiryItem[] => [
  {
    ...blank, id: '1', space: '음식점', sizeLabel: '22평', area: '서울 성동구', dateLabel: '2027. 1. 15.',
    floorLabel: '1층', workHours: '저녁 이후', built: '2009년 전', asbestosReport: '없음',
    message: '주방 바닥 방수 턱까지 걷어 내야 해요. 간판은 다음 분이 쓰신대요.',
    photos: photosOf(1), work: seen(1), createdLabel: '12분 전', createdAtLabel: '2026. 12. 24. 10:18',
  },
  {
    ...blank, id: '2', space: '사무실', sizeLabel: '45평', area: '서울 영등포구', scopeLabel: '원상복구까지',
    floorLabel: '3층 이상, 엘리베이터 있음', dateLabel: '2027. 1. 29.', photos: photosOf(2), work: seen(2),
    createdLabel: '2시간 전', createdAtLabel: '2026. 12. 24. 08:31',
  },
  {
    ...blank, id: '3', space: '그 밖의 공간', area: '경기 안양시', createdLabel: '어제',
    createdAtLabel: '2026. 12. 23. 19:02',
  },
  {
    ...blank, id: '4', status: 'talking', space: '미용실', sizeLabel: '14평', area: '인천 부평구',
    floorLabel: '2층, 엘리베이터 없음', dateLabel: '2027. 1. 20.', photos: photosOf(3), work: seen(3),
    createdLabel: '어제', createdAtLabel: '2026. 12. 23. 11:40',
  },
  {
    ...blank, id: '5', status: 'visit', space: '카페', sizeLabel: '18평', area: '서울 마포구',
    dateLabel: '2027. 1. 31.', photos: photosOf(0), work: seen(0),
    note: { visitAt: '2026-12-28T14:00', memo: '옆 가게와 붙은 벽. 급수관 자리 확인하기' },
    createdLabel: '3일 전', createdAtLabel: '2026. 12. 21. 15:27',
  },
  {
    ...blank, id: '6', status: 'quoted', space: '학원', sizeLabel: '38평', area: '경기 고양시',
    floorLabel: '3층 이상, 엘리베이터 있음', photos: photosOf(4), createdLabel: '1주 전',
    createdAtLabel: '2026. 12. 16. 14:05',
  },
  {
    ...blank, id: '7', status: 'done', space: '매장', sizeLabel: '12평', scopeLabel: '일부만', area: '서울 은평구',
    photos: photosOf(5), createdLabel: '2주 전', createdAtLabel: '2026. 12. 9. 09:52',
  },
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  saveNote: fn<AdminInquiryAPI['saveNote']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: {
        new: count('new'), talking: count('talking'), visit: count('visit'),
        quoted: count('quoted'), won: count('won'), done: count('done'),
      },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.saveNote.mockReset().mockImplementation(async (id, note) => {
    rows = rows.map((item) => (item.id === id ? { ...item, note } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
