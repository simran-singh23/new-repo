import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-card">
      <p className="page-tag">404 Error</p>
      <h2>Page not found</h2>
      <p className="page-text">
        Tusi jis page te jana chaunde si oh available nahi aa. Home page te
        wapis jao.
      </p>
      <Link to="/" className="primary-btn">
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
