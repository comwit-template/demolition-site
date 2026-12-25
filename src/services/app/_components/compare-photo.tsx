'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { ImageAsset } from '@/lib/image'
import type { PhotoPair } from '@/lib/site'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import styles from './photo.module.css'

const clamp = (value: number) => Math.min(100, Math.max(0, value))
const STEPS: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }
const [BEFORE, , AFTER] = siteCopy.stages

/**
 * 끌어서 비교하는 전후 사진. 마우스, 손가락, 화살표 키로 움직인다.
 * 크기는 className 으로 정하고, `tall` 이 있으면 휴대폰에서 세로 사진을 쓴다.
 */
export function ComparePhoto({
  title,
  photos,
  tall,
  greet = false,
  className,
  children,
}: {
  title: string
  photos: PhotoPair
  tall?: PhotoPair | null
  /** 첫 화면에서 처음 한 번 손잡이가 움직인다. */
  greet?: boolean
  className?: string
  /** 사진 아래쪽 가운데에 놓는 한 줄. */
  children?: React.ReactNode
}) {
  const [cut, setCut] = useState(greet ? 60 : 50)
  const [settling, setSettling] = useState(greet)
  /** 손가락이 닿은 자리. 옆으로 움직이기 전에는 사진을 바꾸지 않는다. */
  const touch = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!greet) return
    const timer = setTimeout(() => setCut((value) => (value === 60 ? 45 : value)), 700)
    return () => clearTimeout(timer)
  }, [greet])

  function follow(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    setSettling(false)
    setCut(clamp(((event.clientX - left) / width) * 100))
  }

  const value = Math.round(cut)
  return (
    <div className={cn(styles.frame, className)} style={{ '--cut': `${cut}%` } as CSSProperties}>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${title} ${BEFORE}과 ${AFTER} 비교`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${BEFORE} 사진 ${value}%`}
        className={cn(styles.compare, settling && styles.settling, 'absolute inset-0')}
        style={{ '--cut': `${cut}%` } as CSSProperties}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          if (event.pointerType === 'touch') {
            touch.current = { x: event.clientX, y: event.clientY }
            return
          }
          event.currentTarget.setPointerCapture(event.pointerId)
          follow(event)
        }}
        onPointerMove={(event) => {
          const start = touch.current
          if (start) {
            const [x, y] = [Math.abs(event.clientX - start.x), Math.abs(event.clientY - start.y)]
            if (x < 6 || x < y) return
            touch.current = null
            event.currentTarget.setPointerCapture(event.pointerId)
          }
          if (event.currentTarget.hasPointerCapture(event.pointerId)) follow(event)
        }}
        onPointerUp={(event) => {
          // 끌지 않고 한 번 누르면 그 자리로 옮긴다.
          if (touch.current) follow(event)
          touch.current = null
        }}
        onPointerCancel={() => {
          touch.current = null
        }}
        onKeyDown={(event) => {
          const step = STEPS[event.key]
          if (!step) return
          event.preventDefault()
          setSettling(false)
          setCut((current) => clamp(current + step))
        }}
      >
        <Photo image={photos.after} tall={tall?.after} alt={`${title} ${AFTER}`} />
        <div className={styles.before}>
          <Photo image={photos.before} tall={tall?.before} alt={`${title} ${BEFORE}`} />
        </div>
        <div className={styles.rule} />
        <div className={styles.handle} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5" />
          </svg>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
        <span className={styles.label}>{BEFORE}</span>
        {children ? <span className={cn(styles.label, 'figures pointer-events-auto')}>{children}</span> : null}
        <span className={styles.label}>{AFTER}</span>
      </div>
    </div>
  )
}

function Photo({ image, tall, alt }: { image: ImageAsset; tall?: ImageAsset; alt: string }) {
  return (
    <picture>
      {tall ? <source media="(max-width: 599px)" srcSet={tall.url} /> : null}
      <img
        src={image.url}
        width={image.width}
        height={image.height}
        alt={alt}
        draggable="false"
        fetchPriority="high"
      />
    </picture>
  )
}
