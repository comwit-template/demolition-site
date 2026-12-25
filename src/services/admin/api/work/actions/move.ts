'use server'

import { createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { workRepository } from '@/server/repository'

async function _move(id: string, step: -1 | 1): Promise<void> {
  await requireAdmin()
  await workRepository.move(id, step === -1 ? -1 : 1)
}

export const move = createAction(_move)
