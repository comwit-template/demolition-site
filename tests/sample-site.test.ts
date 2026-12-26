import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  siteCopy,
  workId,
  workSchema,
} from '@/lib/site'
import { siteConfig } from '@/lib/seo/site-config'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    ...content.services.map((service) => service.image),
    ...content.steps.map((step) => step.image),
    ...[content.about.team, content.about.tools].filter((image) => image !== null),
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(...work.photos.map((photo) => photo.image))
    for (const pair of [work.cover?.wide, work.cover?.tall])
      if (pair) images.push(pair.before, pair.after)
  }
  for (const { url, thumb } of images.filter((image) => image !== null))
    for (const file of [url, thumb!]) expect(existsSync(`public${file}`), file).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
  expect(works.filter((work) => work.featured).length).toBeLessThanOrEqual(1)
  for (const { image } of siteCopy.form.photos.guides) expect(existsSync(`public${image}`), image).toBe(true)
})

it('이름은 한곳에서 읽고, 공유 이미지의 원본도 그 이름이다', () => {
  expect(content.company.name).toBe(siteConfig.name)
  expect(siteConfig.title).toContain(siteConfig.name)
  expect(readFileSync('docs/brand/og.html', 'utf8')).toContain(siteConfig.name)
})

it('사례의 업종은 문의에서 고를 수 있어 그대로 이어진다', () => {
  for (const { space } of works) expect(siteCopy.spaces).toContain(space)
})

it('세팅 프롬프트가 어디서나 같은 글이고, 채울 빈칸이 줄마다 하나씩 있다', () => {
  // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
  for (const file of ['README.md', 'AGENTS.md'])
    expect(readFileSync(file, 'utf8').replaceAll(/^ *> ?/gm, ''), file).toContain(SETUP_PROMPT)
  // 작업 화면의 입력칸에 그대로 들어간다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000)
  const blanks = SETUP_PROMPT.split('\n').filter((line) => line.endsWith(':')).length
  expect(blanks).toBeGreaterThanOrEqual(5)
  expect(blanks).toBeLessThanOrEqual(8)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  expect(inquirySchema.shape.phone.parse('01000000000')).toBe('010-0000-0000')
})

it('업체 사진과 절차별 사진을 비워도 공사 전후 사진으로 현장을 비교할 수 있다', () => {
  const profile = siteContentSchema.parse({
    ...content,
    about: { ...content.about, team: null, tools: null },
    steps: content.steps.map((step) => ({ ...step, image: null })),
    services: content.services.map((service) => ({ ...service, image: null })),
  })
  expect(profile.services[0].image).toBeNull()
  expect(workSchema.safeParse({ ...works[0], photos: [] }).success).toBe(false)
})
