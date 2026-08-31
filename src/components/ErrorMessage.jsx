function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-container bento-card">
      <span className="error-icon">⚠️</span>
      <h3>Unable to load repositories</h3>
      <p className="error-text">{message || 'Something went wrong.'}</p>
      <button className="button button-primary retry-button" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}

export default ErrorMessage
