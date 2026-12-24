'use client'

import Link from 'next/link'
import { ArrowDownRightIcon, MapPinIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { signButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'
import { WorkScene } from './work-scene'

export function Hero() {
  const { company, hero } = useContent()
  return (
    <section className={styles.hero}>
      <WorkScene stages={hero.stages} />
      <div className={styles.sign}>
        <p>
          <MapPinIcon />
          {company.area}
        </p>
        <h1>
          <span>{hero.headline[0]}</span>
          <span>{hero.headline[1]}</span>
        </h1>
        <div className={styles.actions}>
          <Link href="/contact" className={signButton()}>
            {siteCopy.nav.contact}
            <ArrowDownRightIcon />
          </Link>
          <Link href="/works" className={signButton({ tone: 'line' })}>
            {siteCopy.nav.works}
          </Link>
        </div>
      </div>
      <div className={styles.breaker} aria-hidden="true">
        <img src="/breaker.svg" width="266" height="330" alt="" />
        <i /><i /><i /><i /><i /><i />
      </div>
      <div className={styles.tape} aria-hidden="true" />
    </section>
  )
}
