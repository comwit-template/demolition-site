'use client'

import { sampleSite } from '@/lib/site-mode'

import { usePathname } from 'next/navigation'
import { QuoteLinks } from '@/services/app/_components'
import { useSite } from '@/services/app/state/site'
import { CallDock } from './call-dock'
import { Footer } from './footer'
import { Header } from './header'
import styles from './site.module.css'

export function AppLayoutClient({ children }: { children: React.ReactNode }) {
  const site = useSite((state) => ({ content: state.content.suspend() }))
  // 문의 화면에는 단계를 넘기는 단추가 있다. 아래 막대가 그 단추를 가리지 않게 뺀다.
  const dock = !usePathname().startsWith('/contact')
  // 실제 모드로 바꿨는데 견본을 옮기지 않은 경우뿐이다. open-site 스킬의 순서를 지키면 나오지 않는다.
  if (!site.content.data)
    return (
      <main className="grid min-h-dvh place-items-center px-6 text-center">
        <h1 className="text-title-lg">업체 정보를 준비하고 있습니다.</h1>
      </main>
    )
  return (
    <div className={styles.site} data-dock={dock} id="top">
      <QuoteLinks>
        {sampleSite ? (
          <p className="bg-cement px-(--gutter) py-2 text-center text-[13px] font-[550] text-soft-foreground">
            업체·사례·금액은 예시입니다. 사진은 AI로 만들었습니다.
          </p>
        ) : null}
        <Header />
        <main>{children}</main>
        <Footer />
        {dock ? <CallDock /> : null}
      </QuoteLinks>
    </div>
  )
}
