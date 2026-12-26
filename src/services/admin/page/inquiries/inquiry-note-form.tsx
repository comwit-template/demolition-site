'use client'

import { useState } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { Textarea } from '@/lib/components/ui/textarea'
import { TimePicker } from '@/lib/components/ui/time-picker'
import type { InquiryNote } from '@/lib/site'

/** 방문 날짜와 내부 메모. 손님에게는 보이지 않는다. */
export function InquiryNoteForm({
  note,
  isSaving,
  onSave,
}: {
  note: InquiryNote
  isSaving: boolean
  onSave(note: InquiryNote): Promise<void>
}) {
  const [savedDay = '', savedTime = ''] = note.visitAt.split('T')
  const [day, setDay] = useState(savedDay)
  const [time, setTime] = useState(savedTime)
  const [memo, setMemo] = useState(note.memo)
  // 시각을 고르지 않으면 오전 10시로 둔다.
  const visitAt = day && `${day}T${time || '10:00'}`
  const changed = visitAt !== note.visitAt || memo.trim() !== note.memo
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <TextField label="방문 날짜">
          <Input type="date" value={day} onChange={(event) => setDay(event.target.value)} />
        </TextField>
        <TextField label="시각">
          <TimePicker value={time} onChange={setTime} disabled={!day} />
        </TextField>
      </div>
      <TextField label="내부 메모">
        <Textarea
          value={memo}
          maxLength={1000}
          placeholder="상담 내용이나 방문 시 확인할 사항"
          onChange={(event) => setMemo(event.target.value)}
        />
      </TextField>
      <Button
        variant="secondary"
        disabled={!changed || isSaving}
        onClick={() => onSave({ visitAt, memo: memo.trim() })}
      >
        날짜와 메모 저장
      </Button>
    </div>
  )
}
