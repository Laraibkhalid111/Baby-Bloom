import landing from './assets/landing.png'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getProducts } from './api'

export function Navbar() {
  const navigate = useNavigate()
  const logout = () => {
    localStorage.removeItem('customerAccessToken')
    localStorage.removeItem('adminAccessToken')
    localStorage.removeItem('riderAccessToken')
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid px-5 px-lg-5">
        <Link className="navbar-brand text-primary fs-4 fw-semibold" to="/">Baby Bloom</Link>
        <div className="navbar-collapse" id="navbarText">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-lg-4">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/signup">Sign Up</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
            {(localStorage.getItem('customerAccessToken') || localStorage.getItem('adminAccessToken') || localStorage.getItem('riderAccessToken')) && <li className="nav-item"><button className="btn btn-link nav-link" onClick={logout}>Logout</button></li>}
          </ul>
          <span className="navbar-text"><Link className="btn btn-primary px-4 py-2" to="/customer/checkout">Buy Now</Link></span>
        </div>
      </div>
    </nav>
  )
}

function ProductCard({ product, size }) {
  return (
    <div className={`col-12 col-lg-${size}`}>
      <div className="card h-100">
        <img src={product.pimage} className="card-img-top" alt={product.pname} style={{ height: '280px', objectFit: 'cover' }} />
        <div className="card-body">
          <h5 className="card-title">{product.pname}</h5>
          <p className="card-text">{product.pdescription}</p>
          <p>Rs. {product.pprice}</p>
          <button className="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    getProducts()
      .then((response) => setProducts(response.data))
      .catch((error) => console.error('Unable to load products:', error))
  }, [])

  return (
    <>
      <Navbar />
      <div className="mx-3 my-4"><img src={landing} className="d-block w-100" alt="Baby Bloom hero" /></div>
      <div className="container my-5">
        <div className="row g-4">
          {products.map((product, index) => (
            <ProductCard
              key={product._id}
              product={product}
              size={index < 4 ? 3 : index === 4 ? 8 : index === 5 ? 4 : 3}
            />
          ))}
        </div>
      </div>
      <footer className="bg-light text-white mt-5">
        <div className="container py-5">
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4"><h4 className="text-primary">Baby Bloom</h4><p className="text-secondary">Gentle care for your little ones. Discover products made for happy, healthy beginnings.</p></div>
            <div className="text-primary col-lg-2 col-md-6 mb-4"><h5>Quick Links</h5><ul className="list-unstyled"><li className="mb-2"><Link to="#" className="text-dark text-decoration-none">Home</Link></li><li className="mb-2"><Link to="#" className="text-dark text-decoration-none">Products</Link></li><li className="mb-2"><Link to="#" className="text-dark text-decoration-none">Baby Tips</Link></li><li><Link to="#" className="text-dark text-decoration-none">About Us</Link></li></ul></div>
            <div className="text-primary col-lg-3 col-md-6 mb-4"><h5>Customer Care</h5><ul className="list-unstyled text-dark"><li className="mb-2">Contact Us</li><li className="mb-2">Shipping &amp; Delivery</li><li className="mb-2">Returns &amp; Exchanges</li><li>FAQs</li></ul></div>
            <div className="text-primary col-lg-3 col-md-6 mb-4"><h5>Get in Touch</h5><p className="mb-2 text-dark">Email: hello@babybloom.com</p></div>
          </div>
          <hr className="border-secondary" />
          <div className="text-center"><p className="mb-0 text-secondary">© 2026 Baby Bloom. All rights reserved.</p></div>
        </div>
      </footer>
    </>
  )
}

export default App
