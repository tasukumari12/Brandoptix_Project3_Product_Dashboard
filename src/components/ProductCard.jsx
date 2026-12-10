import { Link } from 'react-router-dom'
export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <div className="card-body">
        <span className="tag">{product.category}</span>
        <h3>{product.title}</h3>
        <div className="row"><strong>${product.price}</strong><span>⭐ {product.rating}</span></div>
      </div>
    </Link>
  )
}
