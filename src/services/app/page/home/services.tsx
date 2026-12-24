'use client'

import { useState } from 'react'
import { ArrowDownRightIcon, ArrowUpRightIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import styles from './home.module.css'

export function Services() {
  const [active, setActive] = useState(0)
  const { services } = useContent()
  const { image } = services[active]
  return (
    <section className={styles.services}>
      <div>
        <h2 className="sign-title">{siteCopy.nav.services}</h2>
        {services.map(({ title, body }, index) => (
          <div key={title} className={styles.trade}>
            <h3>
              <Button
                variant="plain"
                size="none"
                aria-expanded={active === index}
                aria-disabled={active === index}
                aria-controls={`trade-${index}`}
                onClick={() => setActive(index)}
              >
                <small>0{index + 1}</small>
                {title}
                {active === index ? <ArrowDownRightIcon /> : <ArrowUpRightIcon />}
              </Button>
            </h3>
            <p id={`trade-${index}`} hidden={active !== index} className="sign-body">
              {body}
            </p>
          </div>
        ))}
      </div>
      <div className={styles.detail}>
        <img key={active} src={image.url} alt="" width={image.width} height={image.height} />
      </div>
    </section>
  )
}
