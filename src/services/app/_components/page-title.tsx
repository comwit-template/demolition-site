'use client'

/** 안쪽 페이지의 제목. 아래쪽이 첫 화면처럼 비스듬히 잘린다. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-sign px-(--gutter) pt-[max(40px,5vw)] pb-[max(56px,7vw)] text-sign-foreground">
      <h1 className="slanted sign-hero origin-bottom-left">{children}</h1>
    </div>
  )
}
