'use client'

import { ImageIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { inquiryStatuses, type InquiryStatus } from '@/lib/site'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminInquiry } from '@/services/admin/state/inquiry'
import { InquirySheet } from './inquiry-sheet'
import { StatusChip } from './status-chip'

export default function Inquiries() {
  const inquiry = useAdminInquiry((state) => ({
    list: state.list.load({ status: state.status, page: state.page }),
    status: state.status,
    actions: state.actions,
  }))
  const { items, counts, page, totalPages } = inquiry.list.data
  return (
    <AdminPage>
      <AdminPageHeader title="문의" />
      <div className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
      <SegmentedControl<InquiryStatus | null>
        aria-label="문의 상태"
        className="w-max"
        value={inquiry.status}
        onValueChange={inquiry.actions.filter}
        options={[
          { label: '전체', value: null },
          ...Object.entries(inquiryStatuses).map(([value, label]) => ({
            label,
            value: value as InquiryStatus,
            count: counts[value as InquiryStatus],
          })),
        ]}
      />
      </div>
      {inquiry.list.isLoading ? (
        <Skeleton className="h-80 w-full rounded-card" />
      ) : inquiry.list.isError ? (
        <EmptyState title="문의를 불러오지 못했습니다" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={inquiry.list.isFetching}
        >
          {items.map((item) => (
            <li key={item.id}>
              <Button
                variant="plain"
                size="none"
                className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 rounded-none px-4 py-3.5 text-left whitespace-normal hover:bg-accent active:scale-100 sm:px-5 lg:grid-cols-[88px_1.2fr_1.4fr_1fr_56px_96px]"
                onClick={() => inquiry.actions.open(item)}
              >
                <StatusChip status={item.status} />
                <span className="text-body-sm font-semibold">
                  {item.space} · {item.sizeLabel}
                  <span className="ml-1.5 font-normal text-muted-foreground">{item.scopeLabel}</span>
                </span>
                <span className="text-body-sm text-soft-foreground max-lg:col-start-2 max-lg:row-start-2">
                  {item.area}
                </span>
                <span className="text-body-sm text-soft-foreground max-lg:hidden">
                  {item.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-label text-muted-foreground max-lg:hidden">
                  {item.photos.length ? (
                    <>
                      <ImageIcon className="size-4" aria-label="사진" />
                      {item.photos.length}
                    </>
                  ) : null}
                </span>
                <span className="text-right text-label text-muted-foreground max-lg:col-start-3 max-lg:row-start-1">
                  {item.createdLabel}
                </span>
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={inquiry.status ? '조건에 맞는 문의가 없습니다' : '아직 접수한 문의가 없습니다'}
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={inquiry.actions.setPage} />
      <InquirySheet />
    </AdminPage>
  )
}
