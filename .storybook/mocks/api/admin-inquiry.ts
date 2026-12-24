import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import type { InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

const photosOf = (id: string) =>
  sampleData.works.find((work) => work.id === id)!.photos.slice(0, 2).map((photo) => photo.image)

// 연락처는 모두 자리표시다.
const row = (
  id: string,
  status: InquiryStatus,
  [space, sizeLabel, area, timing]: [string, string, string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
): InquiryItem => ({
  id, status, space, sizeLabel, area, timing, createdLabel, createdAtLabel, photos,
  phone: '010-0000-0000',
})
const samples = (): InquiryItem[] => [
  row('1', 'new', ['음식점', '22평', '서울 성동구', '되도록 빨리'], '12분 전', '2026. 12. 24. 10:18', photosOf('restaurant')),
  row('2', 'new', ['사무실', '45평', '서울 영등포구', '한 달 안에'], '2시간 전', '2026. 12. 24. 08:31', photosOf('office')),
  row('3', 'new', ['그 밖의 공간', '모름', '경기 안양시', '아직 안 정했어요'], '어제', '2026. 12. 23. 19:02'),
  row('4', 'talking', ['미용실', '14평', '인천 부평구', '한 달 안에'], '어제', '2026. 12. 23. 11:40', photosOf('salon')),
  row('5', 'talking', ['카페', '18평', '서울 마포구', '두세 달 안에'], '3일 전', '2026. 12. 21. 15:27', photosOf('cafe')),
  row('6', 'done', ['학원', '38평', '경기 고양시', '한 달 안에'], '1주 전', '2026. 12. 16. 14:05', photosOf('academy')),
  row('7', 'done', ['매장', '12평', '서울 은평구', '되도록 빨리'], '2주 전', '2026. 12. 9. 09:52', photosOf('storefront')),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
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
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
