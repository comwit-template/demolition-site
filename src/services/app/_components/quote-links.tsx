'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

const Query = createContext('')
const SetQuery = createContext<(query: string) => void>(() => {})

/** 현재 화면에서 선택한 조건만 공통 메뉴와 모바일 하단의 문의 링크에 반영한다. */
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
  const query = useContext(Query)
  const home = usePathname() === '/'
  const contact = '/contact' + query
  const price = home ? '/price' + query : '/price'
  const resolve = (href: string) => href === '/contact' ? contact : href === '/price' ? price : href
  return { contact, price, resolve }
}
