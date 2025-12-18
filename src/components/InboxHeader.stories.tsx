import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { InboxHeader } from './InboxHeader'
import { createMockRequests } from '../services/requestsClient'

const meta: Meta<typeof InboxHeader> = {
  title: 'Components/InboxHeader',
  component: InboxHeader,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    onFilterChange: fn(),
    onSortChange: fn(),
    onCreate: fn(),
  },
}

export default meta
type Story = StoryObj<typeof InboxHeader>

const mockItems = createMockRequests()

export const Default: Story = {
  args: {
    items: mockItems,
    filter: 'all',
    sort: 'newest',
  },
}

export const FilteredPending: Story = {
  args: {
    items: mockItems,
    filter: 'pending',
    sort: 'newest',
  },
}

export const FilteredApproved: Story = {
  args: {
    items: mockItems,
    filter: 'approved',
    sort: 'newest',
  },
}

export const FilteredRejected: Story = {
  args: {
    items: mockItems,
    filter: 'rejected',
    sort: 'newest',
  },
}

export const SortedOldest: Story = {
  args: {
    items: mockItems,
    filter: 'all',
    sort: 'oldest',
  },
}

export const EmptyItems: Story = {
  args: {
    items: [],
    filter: 'all',
    sort: 'newest',
  },
}

export const ManyPending: Story = {
  args: {
    items: [
      ...mockItems,
      {
        id: '10',
        title: 'Request 10',
        requester: 'User 10',
        createdAt: '2024-01-01T00:00:00Z',
        status: 'pending' as const,
      },
      {
        id: '11',
        title: 'Request 11',
        requester: 'User 11',
        createdAt: '2024-01-02T00:00:00Z',
        status: 'pending' as const,
      },
      {
        id: '12',
        title: 'Request 12',
        requester: 'User 12',
        createdAt: '2024-01-03T00:00:00Z',
        status: 'pending' as const,
      },
    ],
    filter: 'all',
    sort: 'newest',
  },
}
