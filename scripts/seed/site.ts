import 'server-only'
import type { ImageAsset } from '../../src/lib/image'
import type { PhotoPair, SiteContent } from '../../src/lib/site'
import { sampleData } from '../../src/lib/sample-site'
import { siteRepository, workRepository } from '../../src/server/repository'

const { content, works } = sampleData

/** 견본이 쓰는 사진. 키는 `/site/cafe-before.webp` 같은 화면 주소, 값은 파일 위치다. */
export function samplePhotos(): Record<string, string> {
  const images = [
    ...content.services.map((service) => service.image),
    ...content.steps.map((step) => step.image),
    ...[content.about.team, content.about.tools].filter((image) => image !== null),
    ...works.flatMap((work) => [
      ...work.photos.map((photo) => photo.image),
      ...[work.cover?.wide, work.cover?.tall].flatMap((pair) => (pair ? [pair.before, pair.after] : [])),
    ]),
  ]
  return Object.fromEntries(images.filter((image) => image !== null).map(({ url }) => [url, `public${url}`]))
}

/**
 * 견본 업체 정보, 화면 문구, 현장 사례를 DB로 옮긴다. 중간에 멈춰도 다시 실행하면 없는 것만 채운다.
 * 관리자가 고친 내용은 덮지 않고, 지운 사례를 되살리지 않는다.
 */
export async function seedSite(photos: Record<string, ImageAsset>) {
  const stored = (image: ImageAsset) => photos[image.url]
  const uploaded = <T extends { image: ImageAsset | null }>(item: T): T => ({ ...item, image: item.image && stored(item.image) })
  const both = (pair: PhotoPair | null) =>
    pair && { before: stored(pair.before), after: stored(pair.after) }

  let added = 0
  for (const [index, { id, ...work }] of works.entries()) {
    if (await workRepository.exists(id)) continue
    await workRepository.create(
      {
        ...work,
        photos: work.photos.map(uploaded),
        cover: work.cover && { wide: both(work.cover.wide), tall: both(work.cover.tall) },
      },
      id,
      { sort: index + 1 },
    )
    added += 1
  }

  const siteKept = (await siteRepository.find()) !== null
  if (!siteKept)
    await siteRepository.save({
      ...content,
      services: content.services.map(uploaded),
      steps: content.steps.map(uploaded),
      about: {
        ...content.about,
        team: content.about.team && stored(content.about.team),
        tools: content.about.tools && stored(content.about.tools),
      },
    } satisfies SiteContent)
  return { added, siteKept }
}
