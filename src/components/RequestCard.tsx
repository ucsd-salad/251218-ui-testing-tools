import type { Request } from '../types'
import './RequestCard.css'

type RequestCardProps = {
  request: Request
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
}

export function RequestCard({ request, onApprove, onReject }: RequestCardProps) {
  const isPending = request.status === 'pending'
  const formattedDate = formatDate(request.createdAt)

  return (
    <div className={`request-card request-card--${request.status}`}>
      <div className="request-card__header">
        <h3 className="request-card__title">{request.title}</h3>
        {request.priority && (
          <span className={`request-card__priority request-card__priority--${request.priority}`}>
            {request.priority}
          </span>
        )}
      </div>
      <div className="request-card__meta">
        <span className="request-card__requester">{request.requester}</span>
        <span className="request-card__separator">·</span>
        <span className="request-card__date">{formattedDate}</span>
      </div>
      <div className="request-card__footer">
        <span className={`request-card__status request-card__status--${request.status}`}>
          {request.status}
        </span>
        {isPending && (
          <div className="request-card__actions">
            <button
              className="request-card__button request-card__button--approve"
              onClick={() => onApprove?.(request.id)}
            >
              Approve
            </button>
            <button
              className="request-card__button request-card__button--reject"
              onClick={() => onReject?.(request.id)}
            >
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function formatDate(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
