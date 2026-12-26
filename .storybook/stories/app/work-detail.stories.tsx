import { expect, userEvent, within } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/work-detail'
import { sampleData } from '../../../src/lib/sample-site'

const { id } = sampleData.works[0]

const meta = {
  id: 'app-work-detail',
  title: '사용자/사례 상세',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: `/works/${id}`, segments: [['id', id]] } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Compare: Story = {
  name: '화살표 키로 전후 비교',
  play: async ({ canvasElement }) => {
    const slider = await within(canvasElement).findByRole('slider')
    slider.focus()
    const from = Number(slider.getAttribute('aria-valuenow'))
    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    await expect(Number(slider.getAttribute('aria-valuenow'))).toBe(from + 10)
  },
}
