'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PhoneIcon } from '@comwit/ui/icons'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

/** 모바일에서 언제나 누를 수 있는 전화 단추. */
export function CallDock() {
  const pathname = usePathname()
  const { company } = useContent()
  return (
    <div className={styles.dock}>
      <a href={`tel:${company.phone}`} aria-label={`${company.phone}로 전화하기`}>
        <PhoneIcon />
        {company.phone}
      </a>
      {pathname === '/contact' ? null : <Link href="/contact">{siteCopy.nav.contact}</Link>}
    </div>
  )
}
