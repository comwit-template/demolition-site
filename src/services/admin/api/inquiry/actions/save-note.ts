'use server'

import { inquiryNoteSchema, type InquiryNote } from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { requireAdmin } from '@/server/auth/admin'
import { inquiryRepository } from '@/server/repository'

async function _saveNote(id: string, note: InquiryNote): Promise<void> {
  await requireAdmin()
  const parsed = inquiryNoteSchema.safeParse(note)
  if (!parsed.success) throw new ActionError('방문 날짜와 시각을 모두 골라 주세요.')
  await inquiryRepository.setNote(id, parsed.data)
}

export const saveNote = createAction(_saveNote)
