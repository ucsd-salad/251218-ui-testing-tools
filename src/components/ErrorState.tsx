import './ErrorState.css'

type ErrorStateProps = {
  message: string
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="error-state">
      <div className="error-state__icon">!</div>
      <h2 className="error-state__title">Something went wrong</h2>
      <p className="error-state__message">{message}</p>
    </div>
  )
}
