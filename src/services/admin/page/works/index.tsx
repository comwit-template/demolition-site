'use client'

import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from '@comwit/ui/icons'
import { adminRoutes } from '@/lib/admin-routes'
import { ForesightLink as Link } from '@/lib/components/foresight-link'
import { Button } from '@/lib/components/ui/button'
import { Chip } from '@/lib/components/ui/chip'
import { EmptyState } from '@/lib/components/ui/empty-state'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { formatPrice, workLine } from '@/lib/site'
import { cn } from '@/lib/utils'
import { adminCardRaised, AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'

export default function Works() {
  const work = useAdminWork((state) => ({
    list: state.list.load({ page: state.page, limit: 20 }),
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const { items, page, totalPages } = work.list.data
  return (
    <AdminPage>
      <AdminPageHeader
        title="현장 사례"
        action={
          <Button asChild>
            <Link href={`${adminRoutes.works}/new`}>
              <PlusIcon />
              사례 등록
            </Link>
          </Button>
        }
      />
      {work.list.isLoading ? (
        <Skeleton className="h-96 w-full rounded-card" />
      ) : work.list.isError ? (
        <EmptyState title="사례를 불러오지 못했습니다" description="잠시 뒤에 새로고침해 주세요." />
      ) : items.length ? (
        <ul
          className={cn(adminCardRaised, 'divide-y divide-border overflow-hidden')}
          aria-busy={work.list.isFetching}
        >
          {items.map((item, index) => (
            <li key={item.id} className="flex items-center transition-colors hover:bg-accent">
              <Link
                href={`${adminRoutes.works}/${item.id}`}
                className="flex min-w-0 flex-1 items-center gap-4 p-3 sm:p-4"
              >
                <span className="flex shrink-0 gap-0.5 overflow-hidden rounded-control">
                  {[item.photos[0], item.photos.at(-1)!].map(({ label, image }) => (
                    <img
                      key={image.url}
                      src={image.thumb ?? image.url}
                      alt={label}
                      width={image.width}
                      height={image.height}
                      className="aspect-[4/3] w-16 object-cover sm:w-28"
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="min-w-0 truncate text-body font-semibold">{item.title}</span>
                    {item.featured ? (
                      <Chip size="sm" variant="soft" tone="info">
                        첫 화면
                      </Chip>
                    ) : null}
                  </span>
                  <span className="block text-body-sm text-muted-foreground">{[item.area, workLine(item), item.price === null ? '공사비 비공개' : formatPrice(item.price)].join(' · ')}</span>
                </span>
                {item.published ? null : (
                  <Chip size="sm" variant="soft" tone="neutral">
                    숨김
                  </Chip>
                )}
              </Link>
              <span className="flex flex-col pr-2 sm:flex-row sm:pr-4">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`${item.title} 앞으로`}
                  disabled={work.isSaving || (page === 1 && index === 0)}
                  onClick={() => work.actions.move(item.id, -1)}
                >
                  <ArrowUpIcon />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`${item.title} 뒤로`}
                  disabled={work.isSaving || (page >= totalPages && index === items.length - 1)}
                  onClick={() => work.actions.move(item.id, 1)}
                >
                  <ArrowDownIcon />
                </Button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title="등록한 사례가 없습니다"
          description="철거 전후 사진과 공사 정보를 등록해 주세요."
        />
      )}
      <Pager page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </AdminPage>
  )
}
