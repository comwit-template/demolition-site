'use client'

/** 안쪽 화면의 제목과 한 줄. */
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="px-(--gutter) pt-9 pb-8 pc:pt-16 pc:pb-12">
      <h1 className="heading-page">{title}</h1>
      {children ? <p className="copy mt-3 max-w-[44em] text-pretty text-soft-foreground">{children}</p> : null}
    </header>
  )
}
