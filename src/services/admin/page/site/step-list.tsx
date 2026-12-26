'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import type { SiteContent } from '@/lib/site'
import { ItemList, PhotoField } from '@/services/admin/_components'

type Step = SiteContent['steps'][number]

export function StepList({ steps, onChange }: { steps: Step[]; onChange(steps: Step[]): void }) {
  return (
    <ItemList
      name="순서"
      items={steps}
      max={6}
      blank={() => ({ title: '', body: '', image: null })}
      onChange={onChange}
    >
      {(step, replace, index) => (
        <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
          <div>
            <PhotoField
              label={step.title || `${index + 1}번째 순서`}
              image={step.image}
              onChange={(image) => replace({ image })}
            />
            {step.image ? (
              <Button variant="ghost" size="sm" onClick={() => replace({ image: null })}>
                사진 삭제
              </Button>
            ) : null}
          </div>
          <div className="space-y-4">
            <TextField label="이름" required>
              <Input
                value={step.title}
                maxLength={20}
                onChange={(event) => replace({ title: event.target.value })}
              />
            </TextField>
            <TextField label="한 줄 설명" required>
              <Input
                value={step.body}
                maxLength={120}
                onChange={(event) => replace({ body: event.target.value })}
              />
            </TextField>
          </div>
        </div>
      )}
    </ItemList>
  )
}
