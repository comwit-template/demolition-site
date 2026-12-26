import { siteCopy, toBrief, type WorkFilter, type WorkView } from '@/lib/site'
import type { InquiryAPI } from '@/services/app/api/inquiry'
import type { SiteAPI } from '@/services/app/api/site'
import type { WorkAPI } from '@/services/app/api/work'
import { content, works } from './content'

/** 테스트, 스토리, `pnpm seed:site` 가 함께 쓰는 견본 내용. */
export const sampleData = { content, works: works as WorkView[] }

export const sampleSiteApi: SiteAPI = {
  find: async () => structuredClone(content),
}

const matches = ({ space, band }: WorkFilter) => (work: WorkView) =>
  (!space || work.space === space) &&
  (!band || (work.size >= siteCopy.sizeBands[band].min && work.size <= siteCopy.sizeBands[band].max))

export const sampleWork: WorkAPI = {
  find: async (id) => structuredClone(sampleData.works.find((work) => work.id === id) ?? null),
  findAll: async (filter, { page, limit }) => {
    const found = sampleData.works.filter(matches(filter))
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      total: found.length,
      page,
      limit,
      totalPages: Math.ceil(found.length / limit),
    }
  },
  findFeatured: async () =>
    structuredClone(sampleData.works.find((work) => work.featured) ?? sampleData.works[0] ?? null),
  findBriefs: async () => structuredClone(sampleData.works.map(toBrief)),
}

/** 견본 문의는 이 브라우저에만 남기고 아무 데도 보내지 않는다. 사진은 올리지 않는다. */
export const SAMPLE_INQUIRY_KEY = 'site:sample-inquiry'
export const sampleInquiry: InquiryAPI = {
  async create(input) {
    try {
      localStorage.setItem(SAMPLE_INQUIRY_KEY, JSON.stringify(input))
    } catch {
      throw new Error('이 브라우저에서 저장을 허용하지 않습니다. 저장 설정을 확인한 뒤 다시 시도해 주세요.')
    }
    return { id: 'sample', tickets: [] }
  },
  attachPhotos: async () => {},
}
