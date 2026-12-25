'use client'

import { Contact } from './contact'
import { Faq } from './faq'
import { Grant } from './grant'
import { Hero } from './hero'
import { Included } from './included'
import { Services } from './services'
import { WorkDay } from './work-day'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Works />
      <Services />
      <WorkDay />
      <Included />
      <Grant />
      <Faq />
      <Contact />
    </>
  )
}
