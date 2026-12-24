'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import type { SiteContent } from '@/lib/site'
import styles from './home.module.css'

/** 철거 전, 중, 후로 넘어가는 사진. 처음 한 번 스스로 넘어가고, 내려 보면 마지막 사진이 된다. */
export function WorkScene({ stages }: { stages: SiteContent['hero']['stages'] }) {
  const [stage, setStage] = useState(0)
  const scene = useRef<HTMLDivElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const manual = useRef(false)
  const last = stages.length - 1

  useEffect(() => {
    const element = scene.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let introFinished = false
    let previous = 0
    let frame = 0
    function update() {
      frame = 0
      if (!element || motion.matches) return
      const { top, height } = element.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (element.offsetTop - top) / height))
      element.style.setProperty('--drift', String(progress * 12))
      // 경계를 지날 때만 바꾼다. 그래야 직접 고른 사진이 가만히 남는다.
      const crossed = progress >= 0.16
      if (crossed !== previous >= 0.16) {
        manual.current = false
        setStage(crossed ? last : 1)
      } else if (!manual.current && introFinished && !crossed) {
        setStage(1)
      }
      previous = progress
    }
    const timer = window.setTimeout(() => {
      introFinished = true
      update()
    }, 500)
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [last])

  function select(next: number) {
    manual.current = true
    setStage((next + stages.length) % stages.length)
  }

  return (
    <div
      className={styles.scene}
      ref={scene}
      role="group"
      aria-label="시공 과정 사진"
      onTouchStart={(event) => {
        const touch = event.touches[0]
        swipe.current = { x: touch.clientX, y: touch.clientY }
      }}
      onTouchEnd={(event) => {
        if (!swipe.current) return
        const touch = event.changedTouches[0]
        const dx = touch.clientX - swipe.current.x
        if (Math.abs(dx) > Math.max(50, Math.abs(touch.clientY - swipe.current.y))) {
          select(stage + (dx < 0 ? 1 : -1))
        }
        swipe.current = null
      }}
    >
      {stages.map(({ label, image }, index) => (
        <div
          key={label}
          className={styles.layer}
          data-cut={index < stage}
          aria-hidden={stage !== index}
          style={{ zIndex: index === last ? 0 : last + 1 - index }}
        >
          <img
            src={image.url}
            alt={label}
            width={image.width}
            height={image.height}
            fetchPriority={index < 2 ? 'high' : 'auto'}
            draggable="false"
          />
        </div>
      ))}
      <div className={styles.controls}>
        <div className={styles.steps}>
          {stages.map(({ label }, index) => (
            <Button
              variant="plain"
              size="none"
              key={label}
              aria-pressed={index === stage}
              onClick={() => select(index)}
            >
              <small>0{index + 1}</small>
              {label}
            </Button>
          ))}
        </div>
        <div className={styles.arrows}>
          <Button variant="plain" size="none" aria-label="이전 단계" onClick={() => select(stage - 1)}>
            <ArrowLeftIcon />
          </Button>
          <Button variant="plain" size="none" aria-label="다음 단계" onClick={() => select(stage + 1)}>
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}
