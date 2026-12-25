import { resolveActions } from '@/lib/utils'

export * from './types'

import { find } from './actions/find'
import { findAll } from './actions/find-all'
import { findBriefs } from './actions/find-briefs'
import { findFeatured } from './actions/find-featured'

export const work = resolveActions({ find, findAll, findBriefs, findFeatured })
