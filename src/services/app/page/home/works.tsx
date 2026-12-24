'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './home.module.css'

export function Works() {
  const work = useWork((state) => ({ list: state.list.suspend({ page: 1, limit: 3 }) }))
  const { items } = work.list.data
  if (!items.length) return null
  return (
    <section className={styles.works}>
      <header>
        <h2 className="sign-title">{siteCopy.nav.works}</h2>
        <Link href="/works" className={styles.more}>
          모두 보기
          <ArrowRightIcon />
        </Link>
      </header>
      {items.map((item) => (
        <WorkCard key={item.id} work={item} />
      ))}
    </section>
  )
}
