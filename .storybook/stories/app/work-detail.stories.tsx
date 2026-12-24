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
