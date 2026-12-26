import { action, OnError } from '@comwit/state'
import { toast } from '@/lib/components/ui/toast'
import { popup } from '@/lib/popup'
import type { InquiryNote, InquiryStatus } from '@/lib/site'
import { inquiry as api } from '@/services/admin/api/inquiry'
import { inquiry } from '../model'
import type { InquiryActions, InquiryItem } from '../types'

const toastError = (error: unknown) =>
  toast.error(error instanceof Error ? error.message : '저장하지 못했습니다. 다시 시도해 주세요.')

export const manageActions = action<InquiryActions>(({ state }) => {
  class ManageActions {
    private model = state(inquiry)

    filter(status: InquiryStatus | null) {
      this.model.status = status
      this.model.page = 1
    }
    setPage(page: number) {
      this.model.page = page
    }
    open(item: InquiryItem | null) {
      this.model.opened = item
    }

    private reload() {
      return this.model.list.query({ status: this.model.status, page: this.model.page })
    }

    @OnError(toastError)
    async setStatus(id: string, status: InquiryStatus) {
      this.model.isSaving = true
      try {
        await api.setStatus(id, status)
        if (this.model.opened?.id === id) this.model.opened = { ...this.model.opened, status }
        await this.reload()
      } finally {
        this.model.isSaving = false
      }
    }

    @OnError(toastError)
    async saveNote(id: string, note: InquiryNote) {
      this.model.isSaving = true
      try {
        await api.saveNote(id, note)
        if (this.model.opened?.id === id) this.model.opened = { ...this.model.opened, note }
        await this.reload()
        toast.success('메모를 저장했습니다.')
      } finally {
        this.model.isSaving = false
      }
    }

    @OnError(toastError)
    async remove(id: string) {
      const confirmed = await popup.confirm({
        title: '문의를 지울까요?',
        description: '연락처와 사진도 함께 삭제합니다. 삭제 후에는 복원할 수 없습니다.',
        destructive: true,
      })
      if (!confirmed) return
      this.model.isSaving = true
      try {
        await api.remove(id)
        this.model.opened = null
        await this.reload()
        toast.success('문의를 삭제했습니다.')
      } finally {
        this.model.isSaving = false
      }
    }
  }
  return new ManageActions()
})
