import type { Preview } from '@storybook/nextjs-vite'
import { RootLayoutClient } from '../src/lib/layout/client'
import '../src/app/globals.css'
import './preview.css'
import { withPageShell } from './stories/shell'
import { resetInquiries } from './mocks/api/admin-inquiry'
import { adminUser } from './mocks/api/admin-user'
import { initialUserForPage } from './mocks/session'

const preview: Preview = {
  beforeEach(context) {
    resetInquiries()
    adminUser.getMe.mockReset().mockImplementation(async () =>
      initialUserForPage(context.title, context.parameters.nextjs?.navigation?.pathname),
    )
  },
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    options: {
      storySort: {
        order: ['디자인 시스템', '사용자', ['홈', '현장 사례', '사례 상세', '철거 분야', '비용 안내', '진행 순서', '회사 소개', '견적 문의'], '어드민', '*'],
      },
    },
  },
  decorators: [
    withPageShell,
    (Story, context) => (
      <RootLayoutClient key={context.id}>
        <Story />
      </RootLayoutClient>
    ),
  ],
}

export default preview
