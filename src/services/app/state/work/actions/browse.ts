import { action } from '@comwit/state'
import type { WorkFilter } from '@/lib/site'
import { work } from '../model'
import type { WorkActions } from '../types'

export const browseActions = action<WorkActions>(({ state }) => {
  class BrowseActions {
    private model = state(work)
    setPage(page: number) {
      this.model.page = page
    }
    narrow(change: Partial<WorkFilter>) {
      this.model.filter = { ...this.model.filter, ...change }
      this.model.page = 1
    }
  }
  return new BrowseActions()
})
