'use client'

export * from './types'

import { create } from '@comwit/state'
import { browseActions } from './actions/browse'
import { work } from './model'
import type { WorkActions, WorkState } from './types'

export const useWork = create<WorkState, WorkActions>(work, { actions: [browseActions] })
