'use client'

import Link from 'next/link'
import { formatSize, type WorkView } from '@/lib/site'
import { ComparePhoto, useContent } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './hero.module.css'
import { SimilarPanel } from './similar-panel'

/** 같은 자리의 전후 사진과, 우리 가게와 비슷한 현장의 금액. */
export function Hero() {
  const { hero, company } = useContent()
  const work = useWork((state) => ({ featured: state.featured.suspend() }))
  const item = work.featured.data
  return (
    <section className={styles.hero}>
      {item ? <Photo work={item} /> : null}
      <div className={styles.panel}>
        <h1 className={styles.title}>{hero.title}</h1>
        <p className={styles.body}>{hero.body || [company.area, company.hours].filter(Boolean).join(' · ')}</p>
        <SimilarPanel />
      </div>
    </section>
  )
}

function Photo({ work }: { work: WorkView }) {
  const own = { before: work.photos[0].image, after: work.photos.at(-1)!.image }
  return (
    <ComparePhoto
      greet
      title={work.title}
      photos={work.cover?.wide ?? own}
      tall={work.cover?.tall}
      className={styles.photo}
    >
      <Link href={`/works/${work.id}`} className="hover:underline">
        {work.space} · {formatSize(work.size)} · {work.days}일
      </Link>
    </ComparePhoto>
  )
}
