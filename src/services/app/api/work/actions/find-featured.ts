'use server'

import type { WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { workRepository } from '@/server/repository'
import { presentPublicWork } from '@/server/site'

async function _findFeatured(): Promise<WorkView | null> {
  const work = await workRepository.findFeatured()
  return work && presentPublicWork(work)
}

export const findFeatured = createAction(_findFeatured)
