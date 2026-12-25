'use client'

import { useState } from 'react'
import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import {
  actionButton,
  asOptions,
  Choices,
  conditionQuery,
  SimilarResult,
  SizeField,
  textLink,
  useSimilar,
} from '@/services/app/_components'
import styles from './hero.module.css'

/** 업종과 평수를 고르면 비슷한 현장의 금액이 바로 바뀐다. 처음에는 카페 18평이다. */
export function SimilarPanel() {
  const [space, setSpace] = useState<string>(siteCopy.spaces[0])
  const [size, setSize] = useState<number | null>(18)
  const condition = { space, size, scope: 'all' } as const
  const found = useSimilar(condition)
  const query = conditionQuery(condition)
  return (
    <div className={styles.choose}>
      <div>
        <Choices
          label={siteCopy.form.space}
          options={asOptions(siteCopy.spaces)}
          value={space}
          onChange={setSpace}
          className={styles.spaces}
        />
        <SizeField value={size} onChange={setSize} className={styles.size} />
      </div>
      <SimilarResult found={found} className={styles.result} />
      <div className={styles.actions}>
        <Link href={`/contact${query}`} className={cn(actionButton(), 'px-5 pc:h-12 pc:text-[15px]')}>
          {siteCopy.similar.action}
        </Link>
        <Link href={`/price${query}`} className={cn(textLink, 'pc:text-[14px]')}>
          {siteCopy.similar.more}
        </Link>
      </div>
    </div>
  )
}
