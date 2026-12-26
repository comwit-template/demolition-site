'use client'

import Link from 'next/link'
import { PhoneIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/components/ui/sheet'
import { inquiryStatuses, siteCopy, type InquiryStatus } from '@/lib/site'
import { adminRoutes } from '@/lib/admin-routes'
import { useAdminInquiry } from '@/services/admin/state/inquiry'
import { InquiryNoteForm } from './inquiry-note-form'

const { form } = siteCopy

export function InquirySheet() {
  const inquiry = useAdminInquiry((state) => ({
    opened: state.opened,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const item = inquiry.opened
  return (
    <Sheet open={item !== null} onOpenChange={(open) => !open && inquiry.actions.open(null)}>
      <SheetContent
        glassVariant="frosted"
        className="w-full overflow-y-auto max-sm:rounded-none sm:max-w-md"
      >
        {item ? (
          <>
            <SheetHeader>
              <SheetTitle>
                {item.space} · {item.sizeLabel}
              </SheetTitle>
              <SheetDescription>{item.createdAtLabel}</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-8">
              <Button asChild size="lg" className="w-full text-title-sm">
                <a href={`tel:${item.phone}`}>
                  <PhoneIcon />
                  {item.phone}
                </a>
              </Button>
              <div role="group" aria-label="상태 바꾸기" className="grid grid-cols-3 gap-1.5">
                {Object.entries(inquiryStatuses).map(([value, label]) => (
                  <Button
                    key={value}
                    variant={value === item.status ? 'default' : 'outline'}
                    aria-pressed={value === item.status}
                    disabled={inquiry.isSaving}
                    onClick={() => inquiry.actions.setStatus(item.id, value as InquiryStatus)}
                  >
                    {label}
                  </Button>
                ))}
              </div>
              <InquiryNoteForm
                key={item.id}
                note={item.note}
                isSaving={inquiry.isSaving}
                onSave={(note) => inquiry.actions.saveNote(item.id, note)}
              />
              <dl className="divide-y divide-border border-y border-border text-body-sm">
                {[
                  [form.area.label, item.area],
                  [form.size.label, item.sizeLabel],
                  ['공사 범위', item.scopeLabel],
                  [siteCopy.work.floor, item.floorLabel],
                  ['철거 완료 희망일', item.dateLabel],
                  [form.hours.label, item.workHours],
                  [form.built.label, item.built],
                  [form.asbestos.label, item.asbestosReport],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
                {item.work ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="shrink-0 text-muted-foreground">참고 사례</dt>
                    <dd className="text-right font-semibold">
                      <Link
                        href={`${adminRoutes.works}/${item.work.id}`}
                        className="underline underline-offset-4"
                      >
                        {item.work.title}
                      </Link>
                    </dd>
                  </div>
                ) : null}
              </dl>
              {item.message ? (
                <div>
                  <h3 className="text-label text-muted-foreground">{form.message.label}</h3>
                  <p className="mt-1 text-body-sm leading-relaxed whitespace-pre-line">{item.message}</p>
                </div>
              ) : null}
              {item.photos.length ? (
                <div className="grid grid-cols-2 gap-2">
                  {item.photos.map((photo, index) => (
                    <Link key={photo.url} href={photo.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={photo.thumb ?? photo.url}
                        alt={`현장 사진 ${index + 1}`}
                        width={photo.width}
                        height={photo.height}
                        className="aspect-square w-full rounded-control object-cover"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
              <Button
                variant="ghost"
                className="text-destructive-strong"
                disabled={inquiry.isSaving}
                onClick={() => inquiry.actions.remove(item.id)}
              >
                <Trash2Icon />
                문의 삭제
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
