import { action, OnError } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import type { SiteContent } from '@/lib/site'
import { site as api } from '@/services/admin/api/site'
import { site } from '../model'
import type { SiteActions } from '../types'

const toastError = (error: unknown) =>
  toast.error(error instanceof Error ? error.message : '저장하지 못했습니다. 다시 시도해 주세요.')

export const saveActions = action<SiteActions>(({ state }) => {
  class SaveActions {
    private model = state(site)

    @OnError(toastError)
    async save(content: SiteContent) {
      this.model.isSaving = true
      try {
        await api.save(content)
        this.model.content.set(content)
        toast.success('홈페이지에 변경 사항을 반영했습니다.')
      } finally {
        this.model.isSaving = false
      }
    }
  }
  return new SaveActions()
})
