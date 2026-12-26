import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { PHOTO_LIMIT, type InquiryInput } from '@/lib/site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null, admin: false }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))
vi.mock('@/server/auth/admin', () => ({
  requireAdmin: async () => {
    if (!context.admin) throw new Error('관리자 로그인이 필요합니다.')
  },
}))
const storage = vi.hoisted(() => ({
  createPresignedUploadUrl: vi.fn(),
  deleteObject: vi.fn(),
  publicObjectUrl: (key: string) => `https://assets.invalid/${key}`,
}))
vi.mock('@/server/storage', () => storage)

import { inquiryRepository, workRepository } from '@/server/repository'
import { inquiry } from '@/services/app/api/inquiry'
import { inquiry as adminInquiry } from '@/services/admin/api/inquiry'
import { media } from '@/services/admin/api/media'
import { site as adminSite } from '@/services/admin/api/site'
import { work as adminWork } from '@/services/admin/api/work'
import { sampleData } from '@/lib/sample-site'

const input: InquiryInput = {
  space: '카페',
  size: 18,
  scope: 'all',
  floor: '2층',
  elevator: '없음',
  wantedDate: '2027-01-15',
  workHours: '저녁 이후',
  built: '2009년부터',
  asbestosReport: '없음',
  area: '서울 마포구',
  phone: '010-0000-0000',
  message: '간판은 남겨 주세요.',
  agreed: true,
  workId: null,
}
const page = { page: 1, limit: 20 }
let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  context.admin = true
  close = local.close
  storage.deleteObject.mockResolvedValue(undefined)
  storage.createPresignedUploadUrl.mockImplementation(
    async (name: string, _type: string, path: string) => ({
      key: `${path}/${crypto.randomUUID()}.${name.split('.')[1]}`,
      url: 'https://upload.invalid',
      method: 'PUT',
      headers: {},
      publicUrl: null,
    }),
  )
})
afterEach(() => close())

it('문의가 사진과 함께 관리자에 들어오고, 상태를 바꾸고, 지우면 사진까지 사라진다', async () => {
  const { id, tickets } = await inquiry.create(input, ['image/webp', 'image/jpeg'])
  expect(tickets).toHaveLength(2)
  await inquiry.attachPhotos(id, [{ key: tickets[0].key, width: 800, height: 600 }])

  const listed = await adminInquiry.findAll({ status: null }, page)
  expect(listed.counts).toEqual({ new: 1, talking: 0, visit: 0, quoted: 0, won: 0, done: 0 })
  expect(listed.items[0]).toMatchObject({
    id,
    phone: '010-0000-0000',
    sizeLabel: '18평',
    scopeLabel: '전체 철거',
    floorLabel: '2층, 엘리베이터 없음',
    dateLabel: '2027. 1. 15.',
    message: '간판은 남겨 주세요.',
    work: null,
    note: { visitAt: '', memo: '' },
    status: 'new',
    photos: [{ url: `https://assets.invalid/${tickets[0].key}`, width: 800, height: 600 }],
  })

  await adminInquiry.setStatus(id, 'talking')
  expect((await adminInquiry.findAll({ status: 'new' }, page)).total).toBe(0)
  expect((await adminInquiry.findAll({ status: 'talking' }, page)).total).toBe(1)

  await adminInquiry.remove(id)
  expect(storage.deleteObject).toHaveBeenCalledWith(tickets[0].key)
  expect(await inquiryRepository.findById(id)).toBeNull()
})

it('보고 온 사례의 제목이 보이고, 방문 날짜와 메모를 적어 둔다', async () => {
  const [{ id: workId, ...item }] = sampleData.works
  await adminWork.save(null, item)
  await workRepository.create(item, workId)
  const { id } = await inquiry.create({ ...input, size: null, wantedDate: null, workId }, [])
  await adminInquiry.saveNote(id, { visitAt: '2027-01-12T14:00', memo: '승강기 크기 재기' })

  const [listed] = (await adminInquiry.findAll({ status: null }, page)).items
  expect(listed).toMatchObject({
    sizeLabel: '평수 모름',
    dateLabel: '미정',
    work: { id: workId, title: item.title },
    note: { visitAt: '2027-01-12T14:00', memo: '승강기 크기 재기' },
  })
  await expect(adminInquiry.saveNote(id, { visitAt: '내일', memo: '' })).rejects.toThrow('방문 날짜')
})

it('저장소가 멈춰도 문의는 남는다', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  storage.createPresignedUploadUrl.mockRejectedValue(new Error('down'))
  const { id, tickets } = await inquiry.create(input, ['image/webp'])
  expect(tickets).toEqual([])
  expect(await inquiryRepository.findById(id)).not.toBeNull()
})

it('동의가 없거나 고를 수 없는 답이면 받지 않는다', async () => {
  for (const wrong of [
    { agreed: false },
    { phone: '123' },
    { space: '우주선' },
    { size: 0 },
    { area: '' },
    { scope: '모두' },
    { wantedDate: '내일' },
    { workId: '../cafe' },
  ])
    await expect(
      inquiry.create({ ...input, ...wrong } as InquiryInput, []),
    ).rejects.toThrow('다시 확인')
  await expect(inquiry.create(input, Array(PHOTO_LIMIT + 1).fill('image/webp'))).rejects.toThrow('다시 확인')
  expect((await adminInquiry.findAll({ status: null }, page)).total).toBe(0)
})

it('한 번호로 이어서 보내는 장난 문의를 막는다', async () => {
  for (let i = 0; i < 5; i++) await inquiry.create(input, [])
  await expect(inquiry.create(input, [])).rejects.toThrow('전화로')
  await inquiry.create({ ...input, phone: '010-0000-0001' }, [])
})

it('남의 문의에 사진을 붙이거나 두 번 붙일 수 없다', async () => {
  const mine = await inquiry.create(input, ['image/webp'])
  const other = await inquiry.create(input, ['image/webp'])
  const photo = (key: string) => [{ key, width: 10, height: 10 }]
  await expect(inquiry.attachPhotos(mine.id, photo(other.tickets[0].key))).rejects.toThrow()
  await expect(inquiry.attachPhotos(mine.id, photo('site/logo.webp'))).rejects.toThrow()
  await inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))
  await expect(inquiry.attachPhotos(mine.id, photo(mine.tickets[0].key))).rejects.toThrow()
})

it('로그인하지 않으면 관리자 API가 모두 막힌다', async () => {
  const { id } = await inquiry.create(input, [])
  context.admin = false
  const { id: _id, ...workInput } = sampleData.works[0]
  for (const call of [
    () => adminInquiry.findAll({ status: null }, page),
    () => adminInquiry.setStatus(id, 'done'),
    () => adminInquiry.saveNote(id, { visitAt: '', memo: '' }),
    () => adminInquiry.remove(id),
    () => adminWork.findAll(page),
    () => adminWork.find(sampleData.works[0].id),
    () => adminWork.save(null, workInput),
    () => adminWork.move(sampleData.works[0].id, 1),
    () => adminWork.remove(sampleData.works[0].id),
    () => adminSite.find(),
    () => adminSite.save(sampleData.content),
    () => media.prepare('image/webp'),
  ])
    await expect(call()).rejects.toThrow('관리자 로그인')
  expect((await inquiryRepository.findById(id))!.status).toBe('new')
})
