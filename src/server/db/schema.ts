/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type { InquiryStatus, Scope, SiteContent, WorkInput } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 업체 정보와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  /** 사진을 문자로 받을 번호. 비우면 phone 을 쓴다. */
  sms: text('sms').notNull().default(''),
  email: text('email').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  hours: text('hours').notNull().default(''),
  area: text('area').notNull(),
  /** 업체 정보를 뺀 나머지 화면의 글과 사진 (siteContentSchema). */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 현장 사례. */
export const works = sqliteTable(
  'works',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    area: text('area').notNull(),
    space: text('space').notNull(),
    size: integer('size').notNull(),
    days: integer('days').notNull(),
    /** 만 원 단위. 비어 있으면 어디에도 금액이 나오지 않는다. */
    price: integer('price'),
    costIncludes: text('cost_includes').notNull().default(''),
    costExtras: text('cost_extras').notNull().default(''),
    floor: text('floor').notNull().default(''),
    /** null 은 1층처럼 묻지 않아도 되는 곳. */
    elevator: integer('elevator', { mode: 'boolean' }),
    scope: text('scope').$type<Scope>().notNull().default('all'),
    summary: text('summary').notNull(),
    tasks: text('tasks', { mode: 'json' }).$type<string[]>().notNull(),
    kept: text('kept', { mode: 'json' }).$type<string[]>().notNull().default([]),
    photos: text('photos', { mode: 'json' }).$type<WorkInput['photos']>().notNull(),
    /** 첫 화면에만 쓰는 가로, 세로 사진. */
    cover: text('cover', { mode: 'json' }).$type<WorkInput['cover']>(),
    /** 첫 화면에 쓰는 사례. 저장할 때 한 곳만 남긴다. */
    featured: integer('featured', { mode: 'boolean' }).notNull().default(false),
    /** 작은 숫자가 먼저. 새 사례는 0이라 맨 앞에 온다. */
    sort: integer('sort').notNull().default(0),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('works_public_idx').on(t.published, t.deletedAt, t.createdAt),
    index('works_created_idx').on(t.deletedAt, t.createdAt),
    index('works_sort_idx').on(t.deletedAt, t.sort, t.createdAt),
  ],
)

/** 견적 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    area: text('area').notNull(),
    space: text('space').notNull(),
    size: integer('size'),
    /** 예전 문의가 고른 희망 시기. 지금은 wantedDate 를 받는다. */
    timing: text('timing').notNull(),
    scope: text('scope').$type<Scope>().notNull().default('all'),
    floor: text('floor').notNull().default(''),
    elevator: text('elevator'),
    /** YYYY-MM-DD. null 은 아직 안 정했다는 답. */
    wantedDate: text('wanted_date'),
    workHours: text('work_hours').notNull().default(''),
    built: text('built').notNull().default(''),
    asbestosReport: text('asbestos_report').notNull().default(''),
    message: text('message').notNull().default(''),
    /** 보고 온 사례. 사례를 지워도 문의는 남아서 참조를 걸지 않는다. */
    workId: text('work_id'),
    phone: text('phone').notNull(),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    /** 방문 날짜와 시각. YYYY-MM-DDTHH:mm, 한국 시간. */
    visitAt: text('visit_at').notNull().default(''),
    memo: text('memo').notNull().default(''),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_created_idx').on(t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
