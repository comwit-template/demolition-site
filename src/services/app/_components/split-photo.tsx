'use client'

import { siteCopy, type WorkView } from '@/lib/site'
import styles from './split-photo.module.css'

/** 목록에 쓰는 전후 사진. 첫 장이 전, 마지막 장이 후다. */
export function SplitPhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const before = work.photos[0]
  const after = work.photos.at(-1)!
  return (
    <div className={`${styles.photo} ${styles.reveal}`}>
      <img
        src={after.image.thumb ?? after.image.url}
        width={after.image.width}
        height={after.image.height}
        alt={`${work.title} ${after.label}`}
        loading="lazy"
      />
      <div className={styles.rule} />
      <div className={styles.before}>
        <img
          src={before.image.thumb ?? before.image.url}
          width={before.image.width}
          height={before.image.height}
          alt={`${work.title} ${before.label}`}
          loading="lazy"
        />
      </div>
      <span className={styles.tagBefore}>{siteCopy.before}</span>
      <span className={styles.tagAfter}>{siteCopy.after}</span>
    </div>
  )
}
