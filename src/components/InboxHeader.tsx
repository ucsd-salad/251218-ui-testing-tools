import type { Request } from '../types'
import './InboxHeader.css'

type FilterValue = 'all' | 'pending' | 'approved' | 'rejected'
type SortValue = 'newest' | 'oldest'

type InboxHeaderProps = {
  items: Request[]
  filter: FilterValue
  sort: SortValue
  onFilterChange?: (filter: FilterValue) => void
  onSortChange?: (sort: SortValue) => void
  onCreate?: () => void
}

export function InboxHeader({
  items,
  filter,
  sort,
  onFilterChange,
  onSortChange,
  onCreate,
}: InboxHeaderProps) {
  const counts = {
    pending: items.filter((r) => r.status === 'pending').length,
    approved: items.filter((r) => r.status === 'approved').length,
    rejected: items.filter((r) => r.status === 'rejected').length,
  }

  return (
    <div className="inbox-header">
      <div className="inbox-header__top">
        <div className="inbox-header__title-row">
          <h1 className="inbox-header__title">Requests Inbox</h1>
          <button
            className="inbox-header__create-button"
            onClick={onCreate}
          >
            New Request
          </button>
        </div>
        <div className="inbox-header__counts">
          <span className="inbox-header__count inbox-header__count--pending">
            {counts.pending} pending
          </span>
          <span className="inbox-header__count inbox-header__count--approved">
            {counts.approved} approved
          </span>
          <span className="inbox-header__count inbox-header__count--rejected">
            {counts.rejected} rejected
          </span>
        </div>
      </div>
      <div className="inbox-header__controls">
        <div className="inbox-header__filter">
          <label htmlFor="filter" className="inbox-header__label">
            Filter:
          </label>
          <select
            id="filter"
            className="inbox-header__select"
            value={filter}
            onChange={(e) => onFilterChange?.(e.target.value as FilterValue)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <div className="inbox-header__sort">
          <label htmlFor="sort" className="inbox-header__label">
            Sort:
          </label>
          <select
            id="sort"
            className="inbox-header__select"
            value={sort}
            onChange={(e) => onSortChange?.(e.target.value as SortValue)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>
    </div>
  )
}
