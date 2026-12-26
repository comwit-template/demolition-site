'use client'

import { siteCopy, type WorkBrief } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './photo.module.css'

/** 목록에 쓰는 전후 사진. 왼쪽 반이 전, 오른쪽 반이 후이고 움직이지 않는다. */
export function SplitPhoto({
  work,
  className,
}: {
  work: Pick<WorkBrief, 'title' | 'photos'>
  className?: string
}) {
  const before = work.photos[0].image
  const after = work.photos.at(-1)!.image
  return (
    <div className={cn(styles.frame, 'aspect-[4/3]', className)}>
      <img
        src={after.thumb ?? after.url}
        width={after.width}
        height={after.height}
        alt={`${work.title} ${siteCopy.stages[2]}`}
        loading="lazy"
      />
      <div className={styles.before}>
        <img
          src={before.thumb ?? before.url}
          width={before.width}
          height={before.height}
          alt={`${work.title} ${siteCopy.stages[0]}`}
          loading="lazy"
        />
      </div>
      <div className={styles.rule} />
      <div className="absolute inset-x-2 bottom-2 flex justify-between">
        <span className={styles.label}>{siteCopy.stages[0]}</span>
        <span className={styles.label}>{siteCopy.stages[2]}</span>
      </div>
    </div>
  )
}
