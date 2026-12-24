/** 한 번에 갈라진 블록. 색은 글자색을 따른다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 34" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M8 0h14.5l-7 14.2 6 2.1L12.7 34H0zM26.8 0H40l-8 34H16.9l9.4-20-6.2-2.1z"
      />
    </svg>
  )
}
