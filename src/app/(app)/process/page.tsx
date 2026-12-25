import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ProcessPage from '@/services/app/page/process'

export const metadata = buildMetadata({ title: siteCopy.nav.process, path: '/process' })

export default function Page() {
  return <ProcessPage />
}
