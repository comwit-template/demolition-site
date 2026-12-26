'use client'

import { sampleSite } from '@/lib/site-mode'

import { useContent, useQuoteLinks } from '@/services/app/_components'

import Link from 'next/link'
import { formatPrice, formatSize, siteCopy } from '@/lib/site'
import { useWork } from '@/services/app/state/work'

const order = siteCopy.spaces as readonly string[]
const rank = (space: string) => (order.includes(space) ? order.indexOf(space) : order.length)

/** 금액을 올려 둔 공개 사례를 업종별로 모은 표. */
export function PriceTable() {
  const links = useQuoteLinks()
  const { price } = useContent()
  const work = useWork((state) => ({ briefs: state.briefs.suspend() }))
  const rows = work.briefs.data
    .filter((item) => item.price !== null)
    .toSorted((a, b) => rank(a.space) - rank(b.space) || a.size - b.size)
  if (!rows.length) return null
  return (
    <section id="cost-table" className="px-(--gutter) py-14 pc:py-20">
      <h2 className="heading-section">{sampleSite ? '업종별 예시 견적' : '업종별 공사비 사례'}</h2>
      {price.basis ? <p className="copy-small mt-2 text-muted-foreground">{price.basis}</p> : null}
      <table className="mt-5 w-full border-t border-foreground text-left pc:mt-7">
        <thead className="text-[14px] text-muted-foreground max-[599px]:sr-only">
          <tr className="border-b border-border [&>th]:py-3 [&>th]:font-[450]">
            <th scope="col">업종</th>
            <th scope="col">현장</th>
            <th scope="col">범위</th>
            <th scope="col" className="text-right">
              평수
            </th>
            <th scope="col" className="text-right">
              기간
            </th>
            <th scope="col" className="text-right">
              공사비
            </th>
          </tr>
        </thead>
        <tbody className="figures text-[16px] max-[599px]:block">
          {rows.map((item, index) => (
            <tr
              key={item.id}
              className="border-b border-border max-[599px]:grid max-[599px]:grid-cols-[1fr_auto] max-[599px]:gap-x-3 max-[599px]:py-3.5 min-[600px]:[&>td]:py-3.5"
            >
              <td className="text-muted-foreground max-[599px]:text-[14px] min-[600px]:w-[12%]">
                <span className={rows[index - 1]?.space === item.space ? 'min-[600px]:sr-only' : undefined}>
                  {item.space}
                </span>
                <span className="min-[600px]:hidden"> · {siteCopy.scopes[item.scope]}</span>
              </td>
              <td className="font-[600] max-[599px]:col-start-1 max-[599px]:row-start-2">
                <Link
                  href={links.resolve(`/works/${item.id}`)}
                  className="underline-offset-4 hover:underline"
                >
                  {item.title}
                </Link>
              </td>
              <td className="text-soft-foreground max-[599px]:hidden">{siteCopy.scopes[item.scope]}</td>
              <td className="text-right text-soft-foreground max-[599px]:text-[14px]">
                {formatSize(item.size)}
                <span className="min-[600px]:hidden"> · {item.days}일</span>
              </td>
              <td className="text-right text-soft-foreground max-[599px]:hidden">{item.days}일</td>
              <td className="text-right font-[650] whitespace-nowrap max-[599px]:row-start-2">
                {formatPrice(item.price!)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
