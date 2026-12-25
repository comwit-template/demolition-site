/**
 * 업종마다 달라지는 낱말과 고르는 답. 다른 업종으로 만들 때 이 파일과 `src/lib/sample-site/content.ts` 를 바꾼다.
 * 업체 정보와 현장 사례처럼 관리자에서 고치는 내용은 여기에 두지 않는다.
 */
export const siteCopy = {
  nav: {
    works: '현장 사례',
    services: '철거 분야',
    price: '비용 안내',
    process: '진행 순서',
    about: '회사 소개',
    contact: '견적 문의',
  },
  /** 어디서나 같은 견적 단추의 글. */
  quote: '사진으로 견적 받기',
  quoteShort: '견적 받기',
  /** 사례 사진의 단계. 첫 번째가 전, 마지막이 후로 비교된다. */
  stages: ['철거 전', '철거 중', '철거 후'],
  /** 사례와 문의에서 고르는 업종. */
  spaces: ['카페', '음식점', '사무실', '미용실', '학원', '병원', '매장', '집'],
  otherSpace: '그 밖의 공간',
  /** 비슷한 현장을 찾을 때 한 묶음으로 보는 업종. */
  spaceGroups: [['카페', '음식점'], ['사무실', '학원', '병원'], ['미용실', '매장'], ['집']],
  /** 공사 범위. 앞의 값은 DB에 저장되니 바꾸지 않는다. */
  scopes: { all: '전체', part: '일부만', restore: '원상복구까지' },
  /** 사례 제목 아래에 쓰는 말. */
  scopeNames: { all: '전체 철거', part: '일부 철거', restore: '원상복구' },
  /** 사례 목록을 좁히는 평수. */
  sizeBands: {
    s: { label: '10평대 이하', min: 1, max: 19 },
    m: { label: '20평대', min: 20, max: 29 },
    l: { label: '30평대', min: 30, max: 39 },
    xl: { label: '40평 이상', min: 40, max: 9999 },
  },
  work: {
    size: '평수',
    sizeUnit: '평',
    days: '공사 기간',
    price: '금액',
    floor: '층과 엘리베이터',
    tasks: '걷어 낸 것',
    kept: '남겨 둔 것',
    priceNote: '부가세 별도, 폐기물 처리비 포함',
  },
  similar: {
    title: '비슷한 현장 찾기',
    otherSpaces: '업종은 달라도 평수가 비슷한 현장이에요',
    none: '사진을 보고 알려 드릴게요',
    note: '부가세 별도. 정확한 금액은 현장을 보고 정해요.',
    action: '이 조건으로 견적 받기',
    more: '비슷한 현장 보기',
  },
  /** 문의를 받은 뒤 공사 날까지. 공사하는 날의 순서는 관리자에서 고친다. */
  before: [
    { title: '사진 확인', body: '보내 주신 사진과 평수를 보고 무엇을 걷어 낼지 먼저 정리해요.' },
    { title: '통화', body: '비워야 하는 날, 남길 것, 건물에서 작업할 수 있는 시간을 여쭤봐요.' },
    { title: '방문', body: '바닥과 천장 속, 승강기 크기, 차를 댈 자리를 직접 보고 재요.' },
    { title: '항목별 견적서', body: '철거, 반출, 보양, 청소를 나눠 적어 드려요. 따로 정할 것도 같이 적어요.' },
  ],
  ready: [
    { title: '임대차 계약서', body: '원상복구를 어디까지 하는지 적힌 쪽을 찾아 두세요.' },
    { title: '남길 것 표시', body: '남길 것은 노란 테이프로 표시해 주세요.' },
    { title: '관리실에 알리기', body: '공사 날짜와 승강기 사용을 건물 관리실에 먼저 말해 주세요.' },
    { title: '가스와 인터넷 해지', body: '가스는 막음 공사까지 신청해 두면 첫날 바로 시작할 수 있어요.' },
  ],
  form: {
    steps: ['어떤 공간인가요?', '사진과 날짜', '연락처'],
    space: '업종',
    size: { label: '평수', unknown: '잘 모르겠어요' },
    scope: '어디까지 철거하나요?',
    floor: { label: '몇 층인가요?', options: ['지하', '1층', '2층', '3층 이상'] },
    elevator: { label: '엘리베이터가 있나요?', options: ['있음', '없음', '모름'] },
    photos: {
      label: '현장 사진',
      hint: '휴대폰으로 찍은 사진이면 돼요. 8장까지 올릴 수 있어요.',
      guides: [
        { image: '/site/guide-entrance.webp', label: '입구에서 안쪽' },
        { image: '/site/guide-ceiling.webp', label: '천장' },
        { image: '/site/guide-kitchen.webp', label: '주방이나 화장실' },
      ],
    },
    date: { label: '언제까지 비워야 하나요?', unknown: '아직 안 정했어요' },
    hours: { label: '작업할 수 있는 시간', options: ['낮', '저녁 이후', '모름'] },
    built: { label: '건물을 지은 때', options: ['2009년 전', '그 뒤', '모름'] },
    asbestos: { label: '석면 조사 결과서', options: ['있음', '없음', '모름'] },
    area: { label: '지역', placeholder: '예: 서울 마포구' },
    phone: { label: '전화번호', placeholder: '010-0000-0000' },
    message: { label: '하고 싶은 말', placeholder: '남길 것이나 걱정되는 것을 적어 주세요.' },
  },
  /** 개인정보 동의 문구. 실제로 쓰기 전에 업체의 보관 기간에 맞게 고친다. */
  consent: {
    label: '개인정보 수집과 이용에 동의합니다',
    rows: [
      ['모으는 정보', '전화번호, 지역, 공간 정보, 현장 사진'],
      ['쓰는 곳', '견적 상담과 방문 일정 안내'],
      ['보관 기간', '상담을 마친 뒤 1년까지'],
    ],
    note: '동의하지 않으셔도 됩니다. 그때는 전화로 문의해 주세요.',
  },
} as const
