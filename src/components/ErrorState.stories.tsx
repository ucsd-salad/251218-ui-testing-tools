import type { Meta, StoryObj } from '@storybook/react-vite'
import { ErrorState } from './ErrorState'

const meta: Meta<typeof ErrorState> = {
  title: 'Components/ErrorState',
  component: ErrorState,
  parameters: {
    layout: 'centered',
  },
}

export default meta
type Story = StoryObj<typeof ErrorState>

export const Default: Story = {
  args: {
    message: 'Failed to load requests. Please try again later.',
  },
}

export const NetworkError: Story = {
  args: {
    message: 'Network error: Unable to connect to the server.',
  },
}

export const LongMessage: Story = {
  args: {
    message:
      'An unexpected error occurred while processing your request. This might be due to server maintenance or a temporary issue. Please wait a few minutes and try again. If the problem persists, contact support.',
  },
}
