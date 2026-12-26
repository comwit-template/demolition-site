'use client'

import { Contact } from './contact'
import { Faq } from './faq'
import { Grant } from './grant'
import { Hero } from './hero'
import { Included } from './included'
import { SimilarPanel } from './similar-panel'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Works />
      <SimilarPanel />
      <Included />
      <Contact />
      <Grant />
      <Faq />
    </>
  )
}
