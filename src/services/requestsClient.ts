import type { Request } from '../types'

export interface RequestsClient {
  listRequests(): Promise<Request[]>
  updateStatus(id: string, status: 'approved' | 'rejected'): Promise<void>
}

// Deterministic mock data for Storybook and tests
export function createMockRequests(): Request[] {
  return [
    {
      id: '1',
      title: 'Budget approval for Q1 marketing campaign',
      requester: 'Alice Johnson',
      createdAt: '2024-01-15T09:00:00Z',
      status: 'pending',
      priority: 'high',
    },
    {
      id: '2',
      title: 'Office supplies restock',
      requester: 'Bob Smith',
      createdAt: '2024-01-14T14:30:00Z',
      status: 'pending',
      priority: 'low',
    },
    {
      id: '3',
      title: 'Team building event proposal',
      requester: 'Carol Davis',
      createdAt: '2024-01-13T11:15:00Z',
      status: 'approved',
      priority: 'medium',
    },
    {
      id: '4',
      title: 'New laptop for development team',
      requester: 'David Wilson',
      createdAt: '2024-01-12T16:45:00Z',
      status: 'rejected',
    },
    {
      id: '5',
      title: 'Conference attendance request',
      requester: 'Eve Martinez',
      createdAt: '2024-01-11T08:20:00Z',
      status: 'pending',
      priority: 'medium',
    },
  ]
}

// Edge case mock data for testing
export function createEdgeCaseMockRequests(): Request[] {
  return [
    {
      id: 'edge-1',
      title:
        'This is an extremely long title that should test how the UI handles text overflow and wrapping in the request card component when displaying very lengthy request titles',
      requester: 'A Very Long Name That Might Cause Layout Issues',
      createdAt: '2024-01-10T00:00:00Z',
      status: 'pending',
      priority: 'high',
    },
    {
      id: 'edge-2',
      title: 'X',
      requester: 'Y',
      createdAt: '2024-01-09T23:59:59Z',
      status: 'approved',
    },
    {
      id: 'edge-3',
      title: 'Request without priority field',
      requester: 'Test User',
      createdAt: '2024-01-08T12:00:00Z',
      status: 'rejected',
    },
  ]
}

// Fake implementation for Storybook and tests
export class FakeRequestsClient implements RequestsClient {
  private requests: Request[]

  constructor(initialRequests?: Request[]) {
    this.requests = initialRequests ?? createMockRequests()
  }

  async listRequests(): Promise<Request[]> {
    return [...this.requests]
  }

  async updateStatus(
    id: string,
    status: 'approved' | 'rejected'
  ): Promise<void> {
    const request = this.requests.find((r) => r.id === id)
    if (request && request.status === 'pending') {
      request.status = status
    }
  }
}
