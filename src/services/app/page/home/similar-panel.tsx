'use client'

import { SimilarFinder, useContent } from '@/services/app/_components'

export function SimilarPanel() {
  const { price } = useContent()
  return price.showSimilar ? <SimilarFinder home /> : null
}
