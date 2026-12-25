/**
 * 이름, 탭 제목, 검색과 공유 소개의 원본.
 *
 * 화면에 나오는 이름은 모두 여기의 `name` 을 읽는다. 이름을 바꿀 때는 이 파일을 고친 뒤
 * `docs/brand/` 의 두 파일로 아이콘과 공유 이미지를 다시 만든다. 연결한 뒤에는 머리와 바닥의 이름을 관리자에서도 고친다.
 */
const name = "BARE WALL";

export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name,
  /** Default title. */
  title: `${name} | 상가·사무실 철거와 원상복구`,
  /** Default description for search results and OG. */
  description:
    "서울, 경기, 인천의 상가와 사무실 철거, 원상복구. 비슷한 현장의 금액과 기간을 먼저 보고 사진으로 견적을 받아 보세요.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
