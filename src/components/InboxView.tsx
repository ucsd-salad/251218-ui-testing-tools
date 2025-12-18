import type { InboxViewState } from '../types'
import { LoadingSkeleton } from './LoadingSkeleton'
import { ErrorState } from './ErrorState'
import { EmptyState } from './EmptyState'
import { InboxHeader } from './InboxHeader'
import { RequestList } from './RequestList'
import './InboxView.css'

type InboxViewProps = {
  state: InboxViewState
  onFilterChange?: (filter: 'all' | 'pending' | 'approved' | 'rejected') => void
  onSortChange?: (sort: 'newest' | 'oldest') => void
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
  onCreate?: () => void
}

export function InboxView({
  state,
  onFilterChange,
  onSortChange,
  onApprove,
  onReject,
  onCreate,
}: InboxViewProps) {
  if (state.kind === 'loading') {
    return (
      <div className="inbox-view">
        <LoadingSkeleton />
      </div>
    )
  }

  if (state.kind === 'error') {
    return (
      <div className="inbox-view">
        <ErrorState message={state.message} />
      </div>
    )
  }

  // state.kind === 'ready'
  const filteredItems =
    state.filter === 'all'
      ? state.items
      : state.items.filter((item) => item.status === state.filter)

  const sortedItems = [...filteredItems].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime()
    const dateB = new Date(b.createdAt).getTime()
    return state.sort === 'newest' ? dateB - dateA : dateA - dateB
  })

  return (
    <div className="inbox-view">
      <InboxHeader
        items={state.items}
        filter={state.filter}
        sort={state.sort}
        onFilterChange={onFilterChange}
        onSortChange={onSortChange}
        onCreate={onCreate}
      />
      <div className="inbox-view__content">
        {sortedItems.length === 0 ? (
          <EmptyState />
        ) : (
          <RequestList
            requests={sortedItems}
            onApprove={onApprove}
            onReject={onReject}
          />
        )}
      </div>
    </div>
  )
}
