import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 단추. 벽돌색은 한 화면에 하나만 둔다. */
export const actionButton = cva(
  'inline-flex h-[52px] items-center justify-center gap-2 rounded-[2px] px-6 text-[16px] font-[650] tracking-[-0.015em] whitespace-nowrap transition-colors duration-fast outline-none focus-visible:ring-focus focus-visible:ring-ring focus-visible:ring-offset-focus disabled:opacity-disabled [&_svg]:size-[18px]',
  {
    variants: {
      tone: {
        brand: 'bg-primary text-primary-foreground hover:bg-primary-strong',
        line: 'border border-foreground bg-white text-foreground hover:bg-foreground hover:text-white',
      },
    },
    defaultVariants: { tone: 'brand' },
  },
)
/** 밑줄로만 표시하는 글자 단추. */
export const textLink =
  'inline-flex min-h-11 items-center gap-1 text-[15px] font-[600] tracking-[-0.015em] underline decoration-border-strong decoration-1 underline-offset-[5px] hover:decoration-foreground [&_svg]:size-4'
