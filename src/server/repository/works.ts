import 'server-only'
import { and, asc, count, desc, eq, gte, inArray, isNull, lte, ne } from 'drizzle-orm'
import { siteCopy, type WorkFilter, type WorkInput } from '@/lib/site'
import { getDb } from '@/server/db'
import { works } from '@/server/db/schema'
import { uuid } from './id'
import { toPage, type Pageable, type PageRequest } from './types'

export type Work = typeof works.$inferSelect

/** 관리자가 정한 순서, 같으면 최근에 등록한 순서. */
const order = [asc(works.sort), desc(works.createdAt), desc(works.id)]
const shown = and(isNull(works.deletedAt), eq(works.published, true))
/** 금액 계산과 이어 보기에 한 번에 읽는 사례 수. */
const BRIEF_LIMIT = 200

/** 고객 화면은 공개한 것만 본다. */
async function findAll(
  filter: Partial<WorkFilter> & { publishedOnly: boolean },
  { page, limit }: PageRequest,
): Promise<Pageable<Work>> {
  const db = await getDb()
  const band = filter.band ? siteCopy.sizeBands[filter.band] : null
  const where = and(
    isNull(works.deletedAt),
    filter.publishedOnly ? eq(works.published, true) : undefined,
    filter.space ? eq(works.space, filter.space) : undefined,
    band ? and(gte(works.size, band.min), lte(works.size, band.max)) : undefined,
  )
  const [items, [{ total }]] = await Promise.all([
    db
      .select()
      .from(works)
      .where(where)
      .orderBy(...order)
      .limit(limit)
      .offset((page - 1) * limit),
    db.select({ total: count() }).from(works).where(where),
  ])
  return toPage(items, total, { page, limit })
}

async function findById(id: string): Promise<Work | null> {
  const db = await getDb()
  const [work] = await db
    .select()
    .from(works)
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
  return work ?? null
}

/** 첫 화면에 쓰는 사례. 고른 곳이 없으면 맨 앞 사례다. */
async function findFeatured(): Promise<Work | null> {
  const db = await getDb()
  const [work] = await db
    .select()
    .from(works)
    .where(shown)
    .orderBy(desc(works.featured), ...order)
    .limit(1)
  return work ?? null
}

/** 공개한 사례를 순서대로. 비슷한 현장과 금액표에 쓴다. */
async function findShown(): Promise<Work[]> {
  const db = await getDb()
  return db.select().from(works).where(shown).orderBy(...order).limit(BRIEF_LIMIT)
}

/** 문의가 보고 온 사례의 제목. 지운 사례도 찾는다. */
async function findTitles(ids: string[]): Promise<Record<string, string>> {
  if (!ids.length) return {}
  const db = await getDb()
  const rows = await db
    .select({ id: works.id, title: works.title })
    .from(works)
    .where(inArray(works.id, ids))
  return Object.fromEntries(rows.map(({ id, title }) => [id, title]))
}

/** 견본을 옮길 때 쓴다. 관리자가 지운 사례도 이미 있던 것으로 본다. */
async function exists(id: string): Promise<boolean> {
  const db = await getDb()
  const rows = await db.select({ id: works.id }).from(works).where(eq(works.id, id))
  return rows.length > 0
}

/** 첫 화면에 쓰는 사례는 한 곳만 남긴다. */
async function keepOneFeatured(id: string): Promise<void> {
  const db = await getDb()
  await db
    .update(works)
    .set({ featured: false })
    .where(and(eq(works.featured, true), ne(works.id, id)))
}

async function create(
  input: WorkInput,
  id = uuid(),
  { now = new Date(), sort = 0 }: { now?: Date; sort?: number } = {},
): Promise<string> {
  const db = await getDb()
  await db.insert(works).values({ ...input, id, sort, createdAt: now, updatedAt: now })
  if (input.featured) await keepOneFeatured(id)
  return id
}

async function update(id: string, input: WorkInput): Promise<void> {
  const db = await getDb()
  await db
    .update(works)
    .set({ ...input, updatedAt: new Date() })
    .where(and(eq(works.id, id), isNull(works.deletedAt)))
  if (input.featured) await keepOneFeatured(id)
}

/** 한 칸 앞이나 뒤로 옮긴다. 자리가 달라진 사례만 다시 적는다. */
async function move(id: string, step: -1 | 1): Promise<void> {
  const db = await getDb()
  const rows = await db
    .select({ id: works.id, sort: works.sort })
    .from(works)
    .where(isNull(works.deletedAt))
    .orderBy(...order)
  const from = rows.findIndex((row) => row.id === id)
  const to = from + step
  if (from < 0 || to < 0 || to >= rows.length) return
  rows.splice(to, 0, ...rows.splice(from, 1))
  for (const [index, row] of rows.entries())
    if (row.sort !== index + 1)
      await db.update(works).set({ sort: index + 1 }).where(eq(works.id, row.id))
}

async function remove(id: string): Promise<void> {
  const db = await getDb()
  await db.update(works).set({ deletedAt: new Date() }).where(eq(works.id, id))
}

export const workRepository = {
  findAll,
  findById,
  findFeatured,
  findShown,
  findTitles,
  exists,
  create,
  update,
  move,
  remove,
}
