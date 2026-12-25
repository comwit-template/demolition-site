import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import Page from '../../../src/services/app/page/process'

const meta = {
  id: 'app-process',
  title: '사용자/진행 순서',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/process' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
