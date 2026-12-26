'use server'

import { siteCopy, type WorkFilter, type WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { workRepository, type Pageable, type PageRequest } from '@/server/repository'
import { presentPublicWork } from '@/server/site'

async function _findAll(
  { space, band }: WorkFilter,
  { page, limit }: PageRequest,
): Promise<Pageable<WorkView>> {
  const found = await workRepository.findAll(
    {
      publishedOnly: true,
      space: space ? String(space) : null,
      band: band && Object.hasOwn(siteCopy.sizeBands, band) ? band : null,
    },
    { page: Math.max(1, Math.trunc(page) || 1), limit: Math.min(24, Math.max(1, Math.trunc(limit) || 1)) },
  )
  return { ...found, items: found.items.map(presentPublicWork) }
}

export const findAll = createAction(_findAll)
