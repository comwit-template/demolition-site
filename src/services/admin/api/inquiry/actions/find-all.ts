'use server'

import { kstDateTime, kstRelativeTime } from '@/lib/kst'
import { formatDate, formatSize, siteCopy } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { inquiryRepository, workRepository, type PageRequest } from '@/server/repository'
import type { InquiryFilter, InquiryList } from '../types'

async function _findAll(filter: InquiryFilter, pageable: PageRequest): Promise<InquiryList> {
  await requireAdmin()
  const [found, counts] = await Promise.all([
    inquiryRepository.findAll(filter, pageable),
    inquiryRepository.countByStatus(),
  ])
  const titles = await workRepository.findTitles([
    ...new Set(found.items.flatMap(({ workId }) => (workId ? [workId] : []))),
  ])
  return {
    ...found,
    counts,
    items: found.items.map((item) => ({
      id: item.id,
      area: item.area,
      space: item.space,
      sizeLabel: item.size ? formatSize(item.size) : '평수 모름',
      scopeLabel: siteCopy.scopes[item.scope],
      floorLabel: [item.floor, item.elevator && `엘리베이터 ${item.elevator}`].filter(Boolean).join(', '),
      dateLabel: item.wantedDate ? formatDate(item.wantedDate) : item.timing || '미정',
      workHours: item.workHours,
      built: item.built === '그 뒤' ? '2009년부터' : item.built === '2009년 전' ? '2008년까지' : item.built,
      asbestosReport: item.asbestosReport,
      message: item.message,
      work: item.workId ? { id: item.workId, title: titles[item.workId] ?? '지운 사례' } : null,
      note: { visitAt: item.visitAt, memo: item.memo },
      phone: item.phone,
      photos: item.photos,
      status: item.status,
      createdLabel: kstRelativeTime(item.createdAt),
      createdAtLabel: kstDateTime(item.createdAt).slice(0, -3),
    })),
  }
}

export const findAll = createAction(_findAll)
