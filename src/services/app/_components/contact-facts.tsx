'use client'

import { cn } from '@/lib/utils'
import { useContent } from './use-content'

/** 전화, 지역, 영업시간, 등록 정보. 비워 둔 것은 나오지 않는다. */
export function ContactFacts({ className }: { className?: string }) {
  const { company, records } = useContent()
  const waste = [records.wasteName, records.wasteNumber].filter(Boolean).join(' ')
  const rows = [
    ['다니는 지역', company.area],
    ['영업시간', company.hours],
    ['주소', company.address],
    ['건설업 등록', [records.licenseName, records.licenseNumber].filter(Boolean).join(' ')],
    ['폐기물', waste ? `${waste}에 맡겨요` : '허가받은 수집·운반 업체에 맡겨요'],
  ].filter(([, value]) => value)
  return (
    <dl className={cn('border-t border-foreground', className)}>
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[96px_minmax(0,1fr)] gap-4 border-b border-border py-3.5">
          <dt className="text-[15px] text-muted-foreground">{label}</dt>
          <dd className="figures text-[16px] font-[550]">{value}</dd>
        </div>
      ))}
    </dl>
  )
}
