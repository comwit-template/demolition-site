import type { ImageAsset } from '@/lib/image'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import styles from './site-photo.module.css'

type Props = {
  image: ImageAsset | null
  className: string
  loading?: 'eager' | 'lazy'
}

export function SitePhoto({ image, className, loading = 'lazy' }: Props) {
  if (!image && !sampleSite) return null

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative w-full',
        className,
        !image && 'border border-border bg-cement/35',
        !image && styles.outline,
      )}
    >
      {image && (
        <img
          src={image.url}
          width={image.width}
          height={image.height}
          alt=""
          loading={loading}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  )
}
