'use server'

import { toBrief, type WorkBrief } from '@/lib/site'
import { createAction } from '@/lib/utils'
import { workRepository } from '@/server/repository'

async function _findBriefs(): Promise<WorkBrief[]> {
  return (await workRepository.findShown()).map(toBrief)
}

export const findBriefs = createAction(_findBriefs)
