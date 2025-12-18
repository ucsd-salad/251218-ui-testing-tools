import './LoadingSkeleton.css'

export function LoadingSkeleton() {
  return (
    <div className="loading-skeleton">
      <div className="loading-skeleton__header">
        <div className="loading-skeleton__bar loading-skeleton__bar--short" />
        <div className="loading-skeleton__bar loading-skeleton__bar--medium" />
      </div>
      {[1, 2, 3].map((i) => (
        <div key={i} className="loading-skeleton__card">
          <div className="loading-skeleton__bar loading-skeleton__bar--long" />
          <div className="loading-skeleton__bar loading-skeleton__bar--medium" />
          <div className="loading-skeleton__bar loading-skeleton__bar--short" />
        </div>
      ))}
    </div>
  )
}
