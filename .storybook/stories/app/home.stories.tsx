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

export const QuoteConditions: Story = {
  name: '사무실 32평, 부분 철거 문의',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '사무실' }))
    const size = canvas.getByLabelText('평수')
    await userEvent.clear(size)
    await userEvent.type(size, '32')
    await userEvent.click(canvas.getByRole('button', { name: '부분 철거' }))
    await expect(await canvas.findByText(siteCopy.similar.partial)).toBeVisible()
    const links = canvasElement.querySelectorAll<HTMLAnchorElement>('a[href^="/contact"]')
    await expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      await expect(Object.fromEntries(new URL(link.href).searchParams)).toEqual({
        space: '사무실', size: '32', scope: 'part',
      })
    }
  },
}
