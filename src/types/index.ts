export type Request = {
  id: string
  title: string
  requester: string
  createdAt: string // ISO date string
  status: 'pending' | 'approved' | 'rejected'
  priority?: 'low' | 'medium' | 'high'
}

export type InboxViewState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | {
      kind: 'ready'
      items: Request[]
      filter: 'all' | 'pending' | 'approved' | 'rejected'
      sort: 'newest' | 'oldest'
    }
