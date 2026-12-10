import { useMemo, useState } from 'react'
import useFetch from '../useFetch.js'
import { Loader, ErrorMessage } from '../components/Status.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
export default function Home() {
  const { data, loading, error, retry } = useFetch('https://dummyjson.com/products?limit=100')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const products = data?.products || []
  const categories = useMemo(() => [...new Set(products.map(p => p.category))].sort(), [products])
  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(query.toLowerCase()) && (category === 'all' || p.category === category))
  if (loading) return <Loader text="Loading products..." />
  if (error) return <ErrorMessage message={error} onRetry={retry} />
  return (
    <>
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
      </div>
      <p className="count">{filtered.length} product(s) found</p>
      {filtered.length === 0 ? <p>No products match your search.</p> :
        <div className="grid">{filtered.map(p => <ProductCard key={p.id} product={p} />)}</div>}
    </>
  )
}
