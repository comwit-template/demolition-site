import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 네모난 간판 단추. */
export const signButton = cva(
  'inline-flex h-[3.2em] items-center justify-center gap-[0.45em] rounded-[3px] border-[1.5px] px-[1.3em] text-[clamp(16px,1.45vw,27px)] font-[810] tracking-[-0.035em] transition-colors duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-current focus-visible:ring-offset-4 focus-visible:ring-offset-transparent [&_svg]:size-[1.15em]',
  {
    variants: {
      tone: {
        brand: 'border-primary bg-primary text-sign hover:border-primary-strong hover:bg-primary-strong',
        line: 'border-current hover:border-sign-foreground hover:bg-sign-foreground hover:text-sign',
        sign: 'border-sign bg-sign text-sign-foreground hover:text-primary',
      },
    },
    defaultVariants: { tone: 'brand' },
  },
)
