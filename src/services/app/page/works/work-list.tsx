'use client'

import { Button } from '@/lib/components/ui/button'
import { Pager } from '@/lib/components/ui/pager'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { textLink, WorkCard } from '@/services/app/_components'
import { useWork } from '@/services/app/state/work'
import { WorkFilters } from './work-filters'

const grid = 'mt-6 grid gap-x-6 gap-y-10 min-[600px]:grid-cols-2 pc:mt-8 pc:grid-cols-3 pc:gap-x-7 pc:gap-y-14'
const LIMIT = 12

export function WorkList() {
  const work = useWork((state) => ({
    list: state.list.suspend({ ...state.filter, page: state.page, limit: LIMIT }),
    filter: state.filter,
    actions: state.actions,
  }))
  const { items, total, page, totalPages } = work.list.data
  return (
    <>
      <WorkFilters filter={work.filter} total={total} onChange={work.actions.narrow} />
      {items.length ? (
        <div className={grid} aria-busy={work.list.isFetching}>
          {items.map((item) => (
            <WorkCard key={item.id} work={item} />
          ))}
        </div>
      ) : (
        <div className="mt-8 border-y border-border py-16 text-center">
          <p className="heading-item">이 조건의 현장은 아직 올리지 않았어요</p>
          {work.filter.space || work.filter.band ? (
            <Button
              variant="plain"
              size="none"
              className={`${textLink} mt-2`}
              onClick={() => work.actions.narrow({ space: null, band: null })}
            >
              모든 현장 보기
            </Button>
          ) : null}
        </div>
      )}
      <Pager className="mt-14" page={page} totalPages={totalPages} onChange={work.actions.setPage} />
    </>
  )
}

export function WorkListSkeleton() {
  return (
    <>
      <Skeleton className="h-[133px] w-full" />
      <div className={grid}>
        {[0, 1, 2, 3, 4, 5].map((key) => (
          <div key={key}>
            <Skeleton className="aspect-[4/3] w-full" />
            <Skeleton className="mt-4 h-4 w-1/3" />
            <Skeleton className="mt-2 h-6 w-2/3" />
            <Skeleton className="mt-2 h-4 w-1/2" />
          </div>
        ))}
      </div>
    </>
  )
}
