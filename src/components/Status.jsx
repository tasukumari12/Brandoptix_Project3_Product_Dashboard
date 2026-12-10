export function Loader({ text = 'Loading...' }) {
  return <div className="status"><div className="spinner" /><p>{text}</p></div>
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error">
      <p>Something went wrong: {message}</p>
      {onRetry && <button className="btn" onClick={onRetry}>Retry</button>}
    </div>
  )
}
