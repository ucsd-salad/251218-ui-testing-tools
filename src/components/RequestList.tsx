import type { Request } from '../types'
import { RequestCard } from './RequestCard'
import './RequestList.css'

type RequestListProps = {
  requests: Request[]
  onApprove?: (id: string) => void
  onReject?: (id: string) => void
}

export function RequestList({ requests, onApprove, onReject }: RequestListProps) {
  return (
    <div className="request-list">
      {requests.map((request) => (
        <RequestCard
          key={request.id}
          request={request}
          onApprove={onApprove}
          onReject={onReject}
        />
      ))}
    </div>
  )
}
