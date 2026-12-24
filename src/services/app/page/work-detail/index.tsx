'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { ArrowLeftIcon } from '@comwit/ui/icons'
import { siteCopy, workLine } from '@/lib/site'
import { keepPreviousKey } from '@/lib/state'
import { ComparePhoto, signButton } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import styles from './work-detail.module.css'

export default function WorkDetail() {
  const { id } = useParams<{ id?: string }>()
  const work = useWork((state) => ({ detail: state.detail.suspend(id ?? keepPreviousKey) }))
  const item = work.detail.data
  if (!item) return id == null && !work.detail.isSuccess ? null : <WorkNotFound />

  const between = item.photos.slice(1, -1)
  const facts = [
    ['지역', item.area],
    ['공간', item.space],
    [siteCopy.work.size, item.size + siteCopy.work.sizeUnit],
    [siteCopy.work.days, `${item.days}일`],
  ]
  return (
    <article>
      <div className={styles.top}>
        <header className={styles.head}>
          <Link href="/works" className={styles.back}>
            <ArrowLeftIcon />
            {siteCopy.nav.works}
          </Link>
          <h1 className="slanted sign-title origin-bottom-left min-[801px]:text-[clamp(30px,3.1vw,64px)]!">{item.title}</h1>
          <p>{workLine(item)}</p>
        </header>
        <ComparePhoto work={item} />
      </div>
      <section className={styles.body}>
        <div>
          <p className="sign-heading leading-[1.55]! font-[680]!">{item.summary}</p>
          <Link
            href={`/contact?space=${encodeURIComponent(item.space)}`}
            className={`${signButton({ tone: 'sign' })} mt-[2em] max-[800px]:w-full`}
          >
            비슷한 공간 견적 문의
          </Link>
        </div>
        <div>
          <dl className={styles.facts}>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-[2.4em] text-[clamp(17px,1.4vw,28px)] font-extrabold">
            {siteCopy.work.tasks}
          </h2>
          <ul className={styles.tasks}>
            {item.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </div>
      </section>
      {between.map(({ label, image }) => (
        <figure key={image.url} className={styles.between}>
          <img
            src={image.url}
            alt={`${item.title} ${label}`}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
          <figcaption>{label}</figcaption>
        </figure>
      ))}
    </article>
  )
}

function WorkNotFound() {
  return (
    <div className="px-(--gutter) py-[14vw]">
      <h1 className="sign-title">없는 사례예요.</h1>
      <Link href="/works" className={`${signButton()} mt-[1.6em]`}>
        {siteCopy.nav.works} 보기
      </Link>
    </div>
  )
}

export function WorkDetailSkeleton() {
  return (
    <div className={styles.top} aria-hidden="true">
      <div className={styles.head}>
        <div className="h-[clamp(34px,4.2vw,88px)] w-4/5 bg-white/10" />
        <div className="mt-5 h-6 w-1/2 bg-white/10" />
      </div>
      <div className="aspect-[4/3] bg-white/10" />
    </div>
  )
}
