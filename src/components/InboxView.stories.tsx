import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { InboxView } from './InboxView'
import {
  createMockRequests,
  createEdgeCaseMockRequests,
} from '../services/requestsClient'

const meta: Meta<typeof InboxView> = {
  title: 'Screens/InboxView',
  component: InboxView,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    onFilterChange: fn(),
    onSortChange: fn(),
    onApprove: fn(),
    onReject: fn(),
    onCreate: fn(),
  },
}

export default meta
type Story = StoryObj<typeof InboxView>

export const Loading: Story = {
  args: {
    state: { kind: 'loading' },
  },
}

export const Error: Story = {
  args: {
    state: {
      kind: 'error',
      message: 'Failed to load requests. Please try again later.',
    },
  },
}

export const Empty: Story = {
  args: {
    state: {
      kind: 'ready',
      items: [],
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const Typical: Story = {
  args: {
    state: {
      kind: 'ready',
      items: createMockRequests(),
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const ManyItems: Story = {
  args: {
    state: {
      kind: 'ready',
      items: [
        ...createMockRequests(),
        {
          id: '6',
          title: 'Additional budget for engineering team',
          requester: 'Frank Miller',
          createdAt: '2024-01-10T10:00:00Z',
          status: 'pending' as const,
          priority: 'high' as const,
        },
        {
          id: '7',
          title: 'Software license renewal',
          requester: 'Grace Lee',
          createdAt: '2024-01-09T09:00:00Z',
          status: 'approved' as const,
        },
        {
          id: '8',
          title: 'Remote work equipment request',
          requester: 'Henry Chen',
          createdAt: '2024-01-08T08:00:00Z',
          status: 'pending' as const,
          priority: 'medium' as const,
        },
        {
          id: '9',
          title: 'Training course enrollment',
          requester: 'Ivy Brown',
          createdAt: '2024-01-07T07:00:00Z',
          status: 'rejected' as const,
        },
        {
          id: '10',
          title: 'Parking space request',
          requester: 'Jack Taylor',
          createdAt: '2024-01-06T06:00:00Z',
          status: 'pending' as const,
          priority: 'low' as const,
        },
      ],
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const FilteredEmpty: Story = {
  name: 'Filtered (Empty Result)',
  args: {
    state: {
      kind: 'ready',
      items: createMockRequests(),
      filter: 'rejected',
      sort: 'newest',
    },
  },
}

export const EdgeCases: Story = {
  args: {
    state: {
      kind: 'ready',
      items: createEdgeCaseMockRequests(),
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const AllApproved: Story = {
  args: {
    state: {
      kind: 'ready',
      items: createMockRequests().map((r) => ({ ...r, status: 'approved' as const })),
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const AllRejected: Story = {
  args: {
    state: {
      kind: 'ready',
      items: createMockRequests().map((r) => ({ ...r, status: 'rejected' as const })),
      filter: 'all',
      sort: 'newest',
    },
  },
}

export const SortedOldestFirst: Story = {
  args: {
    state: {
      kind: 'ready',
      items: createMockRequests(),
      filter: 'all',
      sort: 'oldest',
    },
  },
}
