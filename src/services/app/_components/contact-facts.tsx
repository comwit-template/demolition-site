'use client'

import { sampleSite } from '@/lib/site-mode'

import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 전화, 지역, 영업시간, 등록 정보. 비워 둔 것은 나오지 않는다. */
export function ContactFacts({ className }: { className?: string }) {
  const { company, records } = useContent()
  const waste = [records.wasteName, records.wasteNumber].filter(Boolean).join(' ')
  const rows = [
    ['시공 지역', company.area],
    ['영업시간', company.hours],
    ['상호', company.name],
    ['대표', sampleSite ? '' : company.owner],
    ['사업자등록번호', sampleSite ? '' : company.businessNumber],
    ['주소', sampleSite ? '' : company.address],
    ['이메일', sampleSite ? '' : company.email],
    ['건설업 등록', [records.licenseName, records.licenseNumber].filter(Boolean).join(' ')],
    ['폐기물 처리', waste],
  ].filter(([, value]) => value)
  return (
    <dl className={cn('border-t border-foreground', className)}>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[107px_minmax(0,1fr)] gap-4 border-b border-border py-3.5">
          <dt className="text-[15px] text-muted-foreground">{label}</dt>
          <dd className="figures text-[16px] font-[550]">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
