'use server'

import { workId, type WorkView } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { workRepository } from '@/server/repository'
import { presentPublicWork } from '@/server/site'

async function _find(id: string): Promise<WorkView | null> {
  if (!workId.safeParse(id).success) return null
  const work = await workRepository.findById(id)
  return work?.published ? presentPublicWork(work) : null
}

export const find = createAction(_find)
