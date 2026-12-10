import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
export default function App() {
  return (
    <>
      <header className="header"><Link to="/" className="logo">🛍️ Product Dashboard</Link></header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
      <footer className="footer">Built with React · Data from DummyJSON</footer>
    </>
  )
}
