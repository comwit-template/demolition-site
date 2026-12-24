'use client'

import Link from 'next/link'
import { signButton, useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function Consult() {
  const { consult } = useContent()
  return (
    <section className={styles.consult}>
      <h2 className="sign-title">{consult.title}</h2>
      <div>
        <p className="sign-body text-[#434341]">{consult.body}</p>
        <Link href="/contact" className={`${signButton({ tone: 'sign' })} mt-[1.4em]`}>
          {consult.label}
        </Link>
      </div>
    </section>
  )
}
