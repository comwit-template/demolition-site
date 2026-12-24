'use client'

import { Consult } from './consult'
import { Hero } from './hero'
import { Services } from './services'
import { Works } from './works'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Works />
      <Consult />
    </>
  )
}
