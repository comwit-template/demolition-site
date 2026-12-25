import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { siteCopy, toBrief } from '../../../src/lib/site'
import Page from '../../../src/services/app/page/home'
import { work } from '../../mocks/api/app-work'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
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
export const NoPrice: Story = {
  name: '금액을 올리지 않았을 때',
  beforeEach: () => {
    work.findBriefs.mockResolvedValueOnce(
      sampleData.works.map((item) => ({ ...toBrief(item), price: null })),
    )
  },
  play: async ({ canvasElement }) => {
    await expect(await within(canvasElement).findByText(siteCopy.similar.none)).toBeVisible()
  },
}
