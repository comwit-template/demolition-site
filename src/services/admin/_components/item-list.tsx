'use client'

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'

/** 더하고, 빼고, 순서를 바꾸는 목록. 한 줄의 칸은 children 이 그린다. */
export function ItemList<T>({
  items,
  name,
  max,
  min = 0,
  blank,
  onChange,
  children,
}: {
  items: T[]
  /** 단추에 쓰는 이름. 예: 분야 */
  name: string
  max: number
  min?: number
  /** 더할 때 넣을 빈 줄. */
  blank: () => T
  onChange(items: T[]): void
  children(item: T, replace: (change: Partial<T>) => void, index: number): React.ReactNode
}) {
  function move(index: number, to: number) {
    const next = [...items]
    next.splice(to, 0, ...next.splice(index, 1))
    onChange(next)
  }
  return (
    <>
      <div className="divide-y divide-border">
        {items.map((item, index) => (
          <div key={index} className="py-5 first:pt-0">
            {children(
              item,
              (change) => onChange(items.map((old, i) => (i === index ? { ...old, ...change } : old))),
              index,
            )}
            <div className="mt-2 flex justify-end">
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${index + 1}번째 ${name} 위로`}
                disabled={index === 0}
                onClick={() => move(index, index - 1)}
              >
                <ArrowUpIcon />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${index + 1}번째 ${name} 아래로`}
                disabled={index === items.length - 1}
                onClick={() => move(index, index + 1)}
              >
                <ArrowDownIcon />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${index + 1}번째 ${name} 빼기`}
                disabled={items.length <= min}
                onClick={() => onChange(items.filter((_, i) => i !== index))}
              >
                <Trash2Icon />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {items.length < max ? (
        <Button variant="outline" onClick={() => onChange([...items, blank()])}>
          <PlusIcon />
          {name} 더하기
        </Button>
      ) : null}
    </>
  )
}
