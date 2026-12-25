import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/price'

const meta = {
  id: 'app-price',
  title: '사용자/비용 안내',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/price' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const FromHome: Story = {
  name: '첫 화면에서 고르고 왔을 때',
  parameters: {
    nextjs: { navigation: { pathname: '/price', query: { space: '사무실', size: '32', scope: 'all' } } },
  },
}
export const NoSimilar: Story = {
  name: '비슷한 현장이 없을 때',
  parameters: {
    nextjs: { navigation: { pathname: '/price', query: { space: '집', size: '9999', scope: 'all' } } },
  },
}
