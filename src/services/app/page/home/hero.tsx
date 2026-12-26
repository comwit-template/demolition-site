'use client'

import Link from 'next/link'
import { ArrowRightIcon } from '@comwit/ui/icons'
import { siteCopy, type WorkView } from '@/lib/site'
import {
  actionButton,
  conditionQuery,
  textLink,
  useContent,
  useQuoteLinks,
  WorkRecord,
} from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './hero.module.css'

export function Hero() {
  const links = useQuoteLinks()
  const { hero, company } = useContent()
  const work = useWork((state) => ({ featured: state.featured.suspend() }))
  const item = work.featured.data
  return (
    <section className={styles.hero}>
      <header className={styles.head}>
        <h1 className={styles.title}>{hero.title}</h1>
        <Link href={links.resolve('/about')} className={styles.info}>
          {hero.body || [company.area, company.hours].filter(Boolean).join(' · ')}
          <ArrowRightIcon />
        </Link>
      </header>
      {item ? (
        <div className={styles.record} id="featured-work">
          <Link href={links.resolve(`/works/${item.id}`)} className={styles.pair}>
            <Photo work={item} side="before" />
            <Photo work={item} side="after" />
          </Link>
          <div className={styles.panel}>
            <WorkRecord work={item} featured />
            <div className={styles.actions}>
              <Link href={links.resolve(`/works/${item.id}`)} className={textLink}>
                작업 과정 보기 <ArrowRightIcon />
              </Link>
              <Link
                href={links.query ? links.withCase(item.id) : `/contact${conditionQuery(item, item.id)}`}
                className={actionButton()}
              >
                이 사례로 견적 문의
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}

function Photo({ work, side }: { work: WorkView; side: 'before' | 'after' }) {
  const first = side === 'before'
  const image = work.cover?.wide?.[side] ?? (first ? work.photos[0] : work.photos.at(-1)!).image
  const tall = work.cover?.tall?.[side]
  const label = siteCopy.stages[first ? 0 : 2]
  return (
    <figure>
      <picture>
        {tall ? <source media="(max-width: 599px)" srcSet={tall.url} /> : null}
        <img
          src={image.url}
          alt={`${work.title} ${label}`}
          width={image.width}
          height={image.height}
          fetchPriority="high"
        />
      </picture>
      <figcaption>{label}</figcaption>
    </figure>
  )
}
