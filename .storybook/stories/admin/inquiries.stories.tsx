import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/inquiries'
import { inquiry, resetInquiries } from '../../mocks/api/admin-inquiry'

const meta = {
  id: 'admin-inquiries',
  title: '어드민/문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.dashboard } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Opened: Story = {
  name: '문의 펼치기',
  play: async ({ canvasElement }) => {
    await userEvent.click(await within(canvasElement).findByText(/^음식점 · 22평/))
    const sheet = within(await within(document.body).findByRole('dialog'))
    await userEvent.click(sheet.getByRole('button', { name: '통화함' }))
    await expect(inquiry.setStatus).toHaveBeenCalledWith('1', 'talking')
    await userEvent.type(sheet.getByLabelText('내부 메모'), '방수 턱 높이 재기')
    await userEvent.click(sheet.getByRole('button', { name: '날짜와 메모 저장' }))
    await expect(inquiry.saveNote).toHaveBeenCalledWith('1', { visitAt: '', memo: '방수 턱 높이 재기' })
  },
}
export const Empty: Story = { name: '문의 없음', beforeEach: () => resetInquiries([]) }
