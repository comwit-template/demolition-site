'use client'

import { useRef } from 'react'
import { CameraIcon, XIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { PHOTO_LIMIT } from '@/lib/site'

export type PickedPhoto = { file: File; url: string }

/** 단계를 오가도 사진이 남아야 해서, 미리보기 주소는 그 사진을 뺄 때만 놓아준다. */
export function PhotoPicker({
  photos,
  onChange,
}: {
  photos: PickedPhoto[]
  onChange(photos: PickedPhoto[]): void
}) {
  const input = useRef<HTMLInputElement>(null)

  function add(files: File[]) {
    const added = files
      .filter((file) => file.type.startsWith('image/'))
      .slice(0, PHOTO_LIMIT - photos.length)
      .map((file) => ({ file, url: URL.createObjectURL(file) }))
    onChange([...photos, ...added])
  }

  return (
    <div className="grid max-w-[640px] grid-cols-3 gap-2 min-[600px]:grid-cols-4">
      {photos.map((photo, index) => (
        <div key={photo.url} className="relative aspect-square">
          <img src={photo.url} alt={`고른 사진 ${index + 1}`} className="size-full object-cover" />
          <Button
            variant="plain"
            size="none"
            aria-label={`사진 ${index + 1} 빼기`}
            className="absolute top-0 right-0 size-11 bg-foreground text-white hover:bg-soft-foreground"
            onClick={() => {
              URL.revokeObjectURL(photo.url)
              onChange(photos.filter((item) => item !== photo))
            }}
          >
            <XIcon className="size-5" />
          </Button>
        </div>
      ))}
      {photos.length < PHOTO_LIMIT ? (
        <Button
          variant="plain"
          size="none"
          className="aspect-square flex-col gap-1.5 rounded-[2px] border border-dashed border-border-strong bg-white text-[15px] font-[600] hover:border-solid hover:border-foreground"
          onClick={() => input.current?.click()}
        >
          <CameraIcon className="size-7" />
          사진 넣기
        </Button>
      ) : null}
      <Input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        bare
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
        onChange={(event) => {
          add([...(event.target.files ?? [])])
          event.target.value = ''
        }}
      />
    </div>
  )
}
