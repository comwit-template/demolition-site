import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleData, sampleSiteApi, sampleWork } from '@/lib/sample-site'
import { findSimilar, siteContentSchema, siteCopy, type SizeBand, type WorkFilter } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteProfile } from '@/server/db/schema'
import { siteRepository, workRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'
import { work } from '@/services/app/api/work'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

/** 견본에 적은 사진 크기. */
const sizes: Record<string, ImageAsset> = {}
JSON.stringify(sampleData, (_key, value) => {
  if (value && typeof value === 'object' && 'url' in value) sizes[value.url] = value
  return value
})
/** 저장소에 올린 상태. 주소만 바뀌고 파일 이름은 그대로다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      const stored = `https://assets.invalid${url}`
      return [
        url,
        { ...sizes[url], url: stored, thumb: stored.replace('.webp', '-s.webp') },
      ]
    }),
  )
const local = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''))
const every: WorkFilter = { space: null, band: null }
const first = { page: 1, limit: 3 }
const all = { page: 1, limit: 24 }

it('옮긴 뒤에도 고객 화면이 견본과 같다', async () => {
  expect(await seedSite(photos())).toEqual({ added: sampleData.works.length, siteKept: false })
  expect(local(await site.find())).toEqual(await sampleSiteApi.find())
  // 순서, 쪽 나누기, 상세 주소까지 같아야 한다.
  expect(local(await work.findAll(every, first))).toEqual(await sampleWork.findAll(every, first))
  expect(local(await work.findAll(every, all))).toEqual(await sampleWork.findAll(every, all))
  expect(local(await work.findFeatured())).toEqual(await sampleWork.findFeatured())
  expect(local(await work.findBriefs())).toEqual(await sampleWork.findBriefs())
  for (const { space, size } of sampleData.works) {
    const band = (Object.keys(siteCopy.sizeBands) as SizeBand[]).find(
      (key) => size >= siteCopy.sizeBands[key].min && size <= siteCopy.sizeBands[key].max,
    )!
    const narrowed = await work.findAll({ space, band }, all)
    expect(narrowed.total).toBeGreaterThan(0)
    expect(local(narrowed)).toEqual(await sampleWork.findAll({ space, band }, all))
  }
  for (const { id } of sampleData.works)
    expect(local(await work.find(id))).toEqual(await sampleWork.find(id))
})

it('다시 실행해도 주인이 고치고 지운 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const last = sampleData.works.at(-1)!.id
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, company: { ...content.company, name: '우리 업체' } })
  const { id, ...item } = (await work.find(sampleData.works[0].id))!
  await workRepository.update(id, { ...item, title: '고친 제목' })
  await workRepository.remove(last)

  expect(await seedSite(photos())).toEqual({ added: 0, siteKept: true })
  expect((await site.find())!.company.name).toBe('우리 업체')
  expect((await work.find(sampleData.works[0].id))!.title).toBe('고친 제목')
  expect(await work.find(last)).toBeNull()
})

it('중간에 멈춰도 다시 실행하면 빠진 것만 채운다', async () => {
  const create = workRepository.create
  let calls = 0
  const spy = vi.spyOn(workRepository, 'create').mockImplementation((...args) => {
    calls += 1
    return calls > 1 ? Promise.reject(new Error('offline')) : create(...args)
  })
  await expect(seedSite(photos())).rejects.toThrow('offline')
  spy.mockRestore()
  expect(await seedSite(photos())).toEqual({
    added: sampleData.works.length - 1,
    siteKept: false,
  })
  expect(local(await work.findAll(every, all))).toEqual(await sampleWork.findAll(every, all))
})

it('숨긴 사례는 고객 화면에 나오지 않는다', async () => {
  await seedSite(photos())
  const { id, ...item } = (await work.find(sampleData.works[0].id))!
  await workRepository.update(id, { ...item, published: false })
  expect(await work.find(sampleData.works[0].id)).toBeNull()
  expect((await work.findAll(every, all)).items.map((item) => item.id)).not.toContain(id)
  expect((await workRepository.findAll({ publishedOnly: false }, all)).total).toBe(
    sampleData.works.length,
  )
})

it('금액을 비우면 카드, 상세, 비슷한 현장에서 모두 빠진다', async () => {
  await seedSite(photos())
  const { id, ...item } = (await work.find(sampleData.works[0].id))!
  await workRepository.update(id, { ...item, price: null })
  expect(await work.find(id)).toMatchObject({ price: null, costIncludes: '', costExtras: '' })
  expect(await work.findFeatured()).toMatchObject({ price: null, costIncludes: '', costExtras: '' })
  expect((await work.findAll(every, all)).items.find((listed) => listed.id === id)!.price).toBeNull()
  const briefs = await work.findBriefs()
  expect(briefs.find((brief) => brief.id === id)!.price).toBeNull()
  const found = findSimilar(briefs, { space: item.space, size: item.size, scope: item.scope })
  expect(found?.works.map((brief) => brief.id) ?? []).not.toContain(id)
})

it('순서를 옮기고, 첫 화면에 쓰는 사례는 한 곳만 남는다', async () => {
  await seedSite(photos())
  const order = async () => (await work.findAll(every, all)).items.map((item) => item.id)
  const [a, b, c, ...rest] = await order()
  await workRepository.move(b, -1)
  await workRepository.move(a, 1)
  expect(await order()).toEqual([b, c, a, ...rest])
  await workRepository.move(b, -1)
  expect((await order())[0]).toBe(b)

  const { id, ...item } = (await work.find(c))!
  await workRepository.update(id, { ...item, featured: true })
  expect((await work.findFeatured())!.id).toBe(c)
  expect((await workRepository.findAll({ publishedOnly: false }, all)).items.filter((w) => w.featured)).toHaveLength(1)
  // 새로 등록한 사례가 맨 앞에 온다.
  await workRepository.create({ ...item, featured: false }, 'brand-new')
  expect((await order())[0]).toBe('brand-new')
})

it('칸이 늘기 전에 저장한 화면도 그대로 열린다', async () => {
  await seedSite(photos())
  await context.db!.update(siteProfile).set({
    page: {
      hero: { headline: ['상가', '철거'], stages: [] },
      services: sampleData.content.services,
      consult: { label: '상담', title: '지원금 안내', body: '공고를 확인해요.' },
      contact: { title: '문의', body: '전화 주세요.' },
    } as never,
  })
  const saved = (await site.find())!
  expect(siteContentSchema.safeParse(saved).success).toBe(true)
  expect(saved.hero).toEqual(sampleData.content.hero)
  expect(saved.grant).toEqual({ show: true, title: '지원금 안내', body: '공고를 확인해요.' })
})

it('관리자가 수정한 공사비 표기 기준과 사례별 포함·별도 비용을 보존한다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, price: { ...content.price, basis: '부가세 포함' } })
  const { id, ...item } = (await work.findFeatured())!
  const terms = { costIncludes: '바닥 보양', costExtras: '야간 할증 별도' }
  await workRepository.update(id, { ...item, ...terms })
  expect((await site.find())?.price.basis).toBe('부가세 포함')
  expect(await work.find(id)).toMatchObject(terms)
  expect(await work.findFeatured()).toMatchObject(terms)
})
