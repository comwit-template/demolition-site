'use client'

import { useState, type CSSProperties, type PointerEvent } from 'react'
import type { WorkView } from '@/lib/site'
import styles from './split-photo.module.css'

const LEAN = 14
const clamp = (value: number) => Math.min(100 + LEAN, Math.max(0, value))

/** 끌어서 비교하는 전후 사진. 화살표 키로도 움직인다. */
export function ComparePhoto({ work }: { work: Pick<WorkView, 'title' | 'photos'> }) {
  const [cut, setCut] = useState(56)
  const before = work.photos[0]
  const after = work.photos.at(-1)!

  function follow(event: PointerEvent<HTMLDivElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    // 선이 기울어 있어서, 손가락 높이에서 선이 지나가도록 맞춘다.
    const down = Math.min(1, Math.max(0, (event.clientY - top) / height))
    setCut(clamp(((event.clientX - left) / width) * 100 + LEAN * down))
  }

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={`${before.label}과 ${after.label} 비교`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round((cut / (100 + LEAN)) * 100)}
      aria-valuetext={`${before.label} 사진 ${Math.round((cut / (100 + LEAN)) * 100)}%`}
      className={`${styles.photo} ${styles.compare}`}
      style={{ '--cut': `${cut}%` } as CSSProperties}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
      }}
      onKeyDown={(event) => {
        const step = { ArrowLeft: -6, ArrowDown: -6, ArrowRight: 6, ArrowUp: 6 }[event.key]
        if (!step) return
        event.preventDefault()
        setCut((value) => clamp(value + step))
      }}
    >
      <img
        src={after.image.url}
        width={after.image.width}
        height={after.image.height}
        alt={`${work.title} ${after.label}`}
        draggable="false"
      />
      <div className={styles.rule} />
      <div className={styles.before}>
        <img
          src={before.image.url}
          width={before.image.width}
          height={before.image.height}
          alt={`${work.title} ${before.label}`}
          draggable="false"
        />
      </div>
      <span className={styles.tagBefore}>{before.label}</span>
      <span className={styles.tagAfter}>{after.label}</span>
      <div className={styles.handle} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
          <path d="m8.5 6-6 6 6 6M15.5 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  )
}
