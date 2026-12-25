import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import PricePage from '@/services/app/page/price'

export const metadata = buildMetadata({ title: siteCopy.nav.price, path: '/price' })

export default function Page() {
  return <PricePage />
}
