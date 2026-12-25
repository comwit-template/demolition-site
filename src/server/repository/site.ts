import 'server-only'
import { eq } from 'drizzle-orm'
import { content as sample } from '@/lib/sample-site/content'
import type { SiteContent } from '@/lib/site'
import { getDb } from '@/server/db'
import { siteProfile } from '@/server/db/schema'

const MAIN = 'main'

type Page = Omit<SiteContent, 'company'>

/**
 * 칸이 늘기 전에 저장한 화면이면 없는 묶음만 기본 글로 채운다. 저장된 글은 바꾸지 않는다.
 * 예전 상담 안내(consult)는 지원금 안내로 이어진다.
 */
function complete(page: Partial<Page> & { consult?: { title: string; body: string } }): Page {
  const { consult, hero, ...saved } = page
  return {
    records: saved.records ?? sample.records,
    hero: hero?.title ? hero : sample.hero,
    services: saved.services ?? sample.services,
    steps: saved.steps ?? sample.steps,
    price: saved.price ?? sample.price,
    grant:
      saved.grant ??
      (consult ? { show: true, title: consult.title.slice(0, 30), body: consult.body.slice(0, 160) } : sample.grant),
    faq: saved.faq ?? sample.faq,
    about: saved.about ?? sample.about,
  }
}

/** 업체 정보와 화면 문구. 아직 옮기지 않았으면 null. */
async function find(): Promise<SiteContent | null> {
  const db = await getDb()
  const [row] = await db.select().from(siteProfile).where(eq(siteProfile.id, MAIN))
  if (!row) return null
  const { name, phone, sms, email, owner, businessNumber, address, hours, area, page } = row
  return {
    company: { name, phone, sms, email, owner, businessNumber, address, hours, area },
    ...complete(page),
  }
}

async function save({ company, ...page }: SiteContent): Promise<void> {
  const db = await getDb()
  const now = new Date()
  const values = { ...company, page, updatedAt: now }
  await db
    .insert(siteProfile)
    .values({ id: MAIN, createdAt: now, ...values })
    .onConflictDoUpdate({ target: siteProfile.id, set: values })
}

export const siteRepository = { find, save }
