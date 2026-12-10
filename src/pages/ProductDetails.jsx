import { Link, useParams } from 'react-router-dom'
import useFetch from '../useFetch.js'
import { Loader, ErrorMessage } from '../components/Status.jsx'
export default function ProductDetails() {
  const { id } = useParams()
  const { data: p, loading, error, retry } = useFetch(`https://dummyjson.com/products/${id}`)
  if (loading) return <Loader text="Loading product..." />
  if (error) return <ErrorMessage message={error} onRetry={retry} />
  return (
    <div>
      <Link to="/" className="back">← Back to products</Link>
      <div className="details">
        <img src={p.thumbnail} alt={p.title} />
        <div>
          <span className="tag">{p.category}</span>
          <h1>{p.title}</h1>
          <p>{p.description}</p>
          <p className="price">${p.price} <small>({p.discountPercentage}% off)</small></p>
          <p>⭐ {p.rating} · Brand: {p.brand || 'N/A'} · Stock: {p.stock}</p>
          <p><strong>{p.availabilityStatus}</strong></p>
        </div>
      </div>
    </div>
  )
}
