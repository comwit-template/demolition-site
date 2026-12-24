'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { cn } from '@/lib/utils'
import { PageTitle, signButton, useContent } from '@/services/app/_components'
import styles from './services.module.css'

export default function ServicesPage() {
  const { services } = useContent()
  return (
    <>
      <PageTitle>{siteCopy.nav.services}</PageTitle>
      {services.map(({ title, body, items, image }, index) => (
        <section key={title} className={cn(styles.row, index % 2 === 1 && styles.dark)}>
          <img
            className={styles.photo}
            src={image.url}
            alt={title}
            width={image.width}
            height={image.height}
            loading={index ? 'lazy' : 'eager'}
          />
          <div>
            <h2 className="sign-title">{title}</h2>
            <p className="sign-body mt-[1em]">{body}</p>
            {items.length ? (
              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            <Link
              href="/contact"
              className={cn(
                signButton({ tone: index % 2 === 1 ? 'brand' : 'sign' }),
                'mt-[1.8em] max-[800px]:w-full',
              )}
            >
              {siteCopy.nav.contact}
            </Link>
          </div>
        </section>
      ))}
    </>
  )
}
