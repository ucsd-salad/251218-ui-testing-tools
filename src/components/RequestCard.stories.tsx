import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn } from 'storybook/test'
import { RequestCard } from './RequestCard'

const meta: Meta<typeof RequestCard> = {
  title: 'Components/RequestCard',
  component: RequestCard,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: '600px' }}>
        <Story />
      </div>
    ),
  ],
  args: {
    onApprove: fn(),
    onReject: fn(),
  },
}

export default meta
type Story = StoryObj<typeof RequestCard>

export const Pending: Story = {
  args: {
    request: {
      id: '1',
      title: 'Budget approval for Q1 marketing campaign',
      requester: 'Alice Johnson',
      createdAt: '2024-01-15T09:00:00Z',
      status: 'pending',
      priority: 'medium',
    },
  },
}

export const Approved: Story = {
  args: {
    request: {
      id: '2',
      title: 'Team building event proposal',
      requester: 'Bob Smith',
      createdAt: '2024-01-14T14:30:00Z',
      status: 'approved',
      priority: 'low',
    },
  },
}

export const Rejected: Story = {
  args: {
    request: {
      id: '3',
      title: 'New laptop for development team',
      requester: 'Carol Davis',
      createdAt: '2024-01-13T11:15:00Z',
      status: 'rejected',
      priority: 'high',
    },
  },
}

export const HighPriority: Story = {
  args: {
    request: {
      id: '4',
      title: 'Emergency server maintenance approval',
      requester: 'David Wilson',
      createdAt: '2024-01-12T16:45:00Z',
      status: 'pending',
      priority: 'high',
    },
  },
}

export const NoPriority: Story = {
  args: {
    request: {
      id: '5',
      title: 'Conference attendance request',
      requester: 'Eve Martinez',
      createdAt: '2024-01-11T08:20:00Z',
      status: 'pending',
    },
  },
}

export const LongText: Story = {
  args: {
    request: {
      id: '6',
      title:
        'This is an extremely long title that should test how the UI handles text overflow and wrapping in the request card component when displaying very lengthy request titles that might span multiple lines',
      requester: 'A Very Long Name That Might Cause Layout Issues In The Card',
      createdAt: '2024-01-10T00:00:00Z',
      status: 'pending',
      priority: 'medium',
    },
  },
}

export const MinimalText: Story = {
  args: {
    request: {
      id: '7',
      title: 'X',
      requester: 'Y',
      createdAt: '2024-01-09T23:59:59Z',
      status: 'approved',
    },
  },
}

export const CanApprove: Story = {
  args: {
    request: {
      id: '8',
      title: 'Request that can be approved',
      requester: 'Frank Thomas',
      createdAt: '2024-01-08T12:00:00Z',
      status: 'pending',
    },
  },
  play: async ({ args, canvasElement }) => {
    const approveButton = canvasElement.querySelector(
      '.request-card__button--approve'
    ) as HTMLButtonElement
    approveButton.click()
    expect(args.onApprove).toHaveBeenCalledWith('8')
  }
}

export const CanReject: Story = {
  args: {
    request: {
      id: '9',
      title: 'Request that can be rejected',
      requester: 'Grace Lee',
      createdAt: '2024-01-07T10:30:00Z',
      status: 'pending',
    },
  },
  play: async ({ args, canvasElement }) => {
    const rejectButton = canvasElement.querySelector(
      '.request-card__button--reject'
    ) as HTMLButtonElement
    rejectButton.click()
    expect(args.onReject).toHaveBeenCalledWith('9')
  }
}
