import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/contact'
import { inquiry } from '../../mocks/api/app-inquiry'

const meta = {
  id: 'app-contact',
  title: '사용자/견적 문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/contact' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const FromWork: Story = {
  name: '사례를 보고 왔을 때',
  parameters: {
    nextjs: {
      navigation: {
        pathname: '/contact',
        query: { space: '사무실', size: '32', scope: 'all', work: 'office' },
      },
    },
  },
}
export const Missing: Story = {
  name: '빈칸이 있을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '다음' }))
    await expect(await canvas.findByText('업종을 골라 주세요.')).toBeVisible()
    await expect(inquiry.create).not.toHaveBeenCalled()
  },
}
