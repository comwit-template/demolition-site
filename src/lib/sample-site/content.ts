import type { SiteContent, WorkInput } from '@/lib/site'
import type { ImageAsset } from '@/lib/image'

/**
 * 견본 내용. 연결하기 전에는 이 파일이 곧 홈페이지이고, `pnpm seed:site` 가 이 내용을 DB로 옮긴다.
 * 업체 정보와 시공 사례는 모두 지어낸 예시이고 사진은 AI로 만들었다(docs/photos.md).
 */

/** `public/site/` 의 사진. 목록에 쓰는 작은 파일(`-s`)이 함께 있다. */
const photo = (name: string): ImageAsset => ({
  url: `/site/${name}.webp`,
  width: 1448,
  height: 1086,
  thumb: `/site/${name}-s.webp`,
})
const stages = (place: string) => [
  { label: '철거 전', image: photo(`${place}-before`) },
  { label: '철거 중', image: photo(`${place}-during`) },
  { label: '철거 후', image: photo(`${place}-after`) },
]

export const content: SiteContent = {
  company: {
    name: '한방철거',
    phone: '010-0000-0000',
    email: 'hello@example.com',
    owner: '홍길동',
    businessNumber: '000-00-00000',
    address: '서울특별시 ○○구 ○○로 00, 1층',
    hours: '월–토 08:00 – 18:00',
    area: '서울 · 경기 · 인천',
  },
  hero: {
    headline: ['상가철거', '원상복구'],
    stages: stages('cafe'),
  },
  services: [
    {
      title: '상가 철거',
      body: '가게를 비울 때 남길 것과 걷어 낼 것을 먼저 정합니다. 간판부터 집기, 칸막이, 바닥까지 한 번에 철거하고 폐기물도 함께 내보냅니다.',
      items: ['간판과 어닝', '주방과 카운터', '칸막이와 천장', '집기와 폐기물'],
      image: photo('restaurant-during'),
    },
    {
      title: '원상복구',
      body: '임대차 계약서의 원상복구 조건을 보고 어디까지 되돌릴지 정합니다. 바닥, 벽, 천장을 입점하기 전 모습으로 돌려놓습니다.',
      items: ['바닥재 걷어 내기', '벽체와 타일', '천장과 조명', '배관과 전기 마감'],
      image: photo('office-after'),
    },
    {
      title: '부분 철거',
      body: '영업을 계속하면서 필요한 곳만 걷어 냅니다. 옆 가게와 남겨 둘 시설에 먼지와 소음이 덜 가도록 막고 작업합니다.',
      items: ['가벽 하나', '주방만', '간판 교체', '화장실'],
      image: photo('salon-during'),
    },
  ],
  consult: {
    label: '폐업지원 상담',
    title: '폐업지원금, 철거 전에 알아보세요.',
    body: '철거를 시작한 뒤에는 신청하기 어려운 지원이 있습니다. 대상이 되는지, 어떤 서류가 필요한지 견적을 낼 때 함께 확인해 드립니다.',
  },
  contact: {
    title: '방문 견적',
    body: '가게 위치와 업종, 원하는 날짜를 알려 주세요.',
  },
}

/** 보이는 순서대로 적는다. id 는 주소가 된다: /works/cafe */
export const works: (WorkInput & { id: string })[] = [
  {
    id: 'cafe',
    title: '골목 카페 전체 철거',
    area: '서울 마포구',
    space: '카페',
    size: 18,
    days: 3,
    summary:
      '카운터와 주방 설비를 먼저 빼고 타일과 천장 조명을 걷어 냈습니다. 창가 자리까지 비워 콘크리트 바닥 상태로 돌려드렸습니다.',
    tasks: ['카운터와 주방 상하부장', '벽 타일과 선반', '레일 조명', '바닥재', '폐기물 반출'],
    photos: stages('cafe'),
    published: true,
  },
  {
    id: 'restaurant',
    title: '고깃집 배기 덕트와 주방 철거',
    area: '경기 부천시',
    space: '음식점',
    size: 24,
    days: 4,
    summary:
      '가스를 잠근 것을 확인하고 테이블과 덕트부터 내렸습니다. 기름때가 밴 벽 마감재와 바닥 타일까지 걷어 냈습니다.',
    tasks: ['배기 덕트와 후드', '불판 테이블', '벽 마감재', '바닥 타일', '가스 배관 마감'],
    photos: stages('restaurant'),
    published: true,
  },
  {
    id: 'office',
    title: '사무실 유리 칸막이와 천장 철거',
    area: '서울 금천구',
    space: '사무실',
    size: 32,
    days: 3,
    summary:
      '회의실 유리 칸막이를 깨지 않게 떼어 낸 다음 천장과 카펫 타일을 걷어 냈습니다. 엘리베이터는 주말에만 썼습니다.',
    tasks: ['유리 칸막이', '텍스 천장과 조명', '카펫 타일', '블라인드', '사무 집기 반출'],
    photos: stages('office'),
    published: true,
  },
  {
    id: 'salon',
    title: '미용실 샴푸대와 타일 철거',
    area: '인천 부평구',
    space: '미용실',
    size: 15,
    days: 2,
    summary:
      '샴푸대의 급수와 배수를 막은 뒤 거울, 가벽, 바닥 타일을 철거했습니다. 배관은 다음 가게가 쓸 수 있게 마감해 두었습니다.',
    tasks: ['샴푸대와 배관 마감', '벽 거울', '가벽', '바닥 타일'],
    photos: stages('salon'),
    published: true,
  },
  {
    id: 'academy',
    title: '학원 교실 칸막이 철거',
    area: '경기 고양시',
    space: '학원',
    size: 40,
    days: 4,
    summary:
      '교실을 나누던 석고 벽과 문을 모두 걷어 내 하나의 공간으로 비웠습니다. 아래층이 영업을 마친 저녁에 소음이 큰 작업을 했습니다.',
    tasks: ['석고 칸막이와 문', '천장', '장판', '책걸상과 칠판 반출'],
    photos: stages('academy'),
    published: true,
  },
  {
    id: 'storefront',
    title: '옷가게 간판과 외부 데크 철거',
    area: '서울 은평구',
    space: '매장',
    size: 12,
    days: 1,
    summary:
      '보행자가 다니는 길이라 안전띠를 먼저 치고 간판과 어닝을 내렸습니다. 벽돌에 남은 앵커 구멍은 메웠습니다.',
    tasks: ['간판과 전기선', '어닝', '진열 데크', '벽면 구멍 메우기'],
    photos: stages('storefront'),
    published: true,
  },
]
