'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSearchParams } from 'next/navigation'
import { inquirySchema, scopes } from '@/lib/site'
import { conditionQuery } from './use-similar'

const Query = createContext('')
const SetQuery = createContext<(query: string) => void>(() => {})

/** 업체 정보나 비용 기준을 확인한 뒤에도 공개 조건만 이어 간다. */
export function QuoteLinks({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  return (
    <SetQuery.Provider value={setQuery}>
      <Query.Provider value={query}>{children}</Query.Provider>
    </SetQuery.Provider>
  )
}

export function useQuoteQuery(query: string) {
  const setQuery = useContext(SetQuery)
  useEffect(() => {
    setQuery(query)
    return () => setQuery('')
  }, [query, setQuery])
}

export function useQuoteLinks() {
  const params = useSearchParams()
  const selected = {
    space: inquirySchema.shape.space.safeParse(params.get('space')).data,
    size: Number(params.get('size')?.match(/^\d{1,4}$/)?.[0]) || null,
    scope: scopes.find((scope) => scope === params.get('scope')),
  }
  const reference = inquirySchema.shape.workId.safeParse(params.get('work')).data ?? undefined
  const query = useContext(Query) || conditionQuery(selected, reference)
  const resolve = (href: string) => href + query
  const withCase = (id: string) => {
    const next = new URLSearchParams(query)
    next.set('work', id)
    return '/contact?' + next.toString()
  }
  return {
    contact: resolve('/contact'),
    price: resolve('/price'),
    resolve,
    withCase,
    selected,
    reference,
    query,
  }
}
