import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="page-card hero-card">
      <p className="page-tag">Admissions Open 2026</p>
      <h1 className="hero-title">Learn with confidence at webliqiuds Future Institute</h1>
       <p className="page-text hero-text">
        Simple coaching website layout for an institute. Itthe tusi institute da
        intro, teachers, results, te course highlights show kar sakde o.
      </p>

      <div className="hero-actions">
        <Link to="/courses" className="primary-btn">
          View Courses
        </Link>
        <Link to="/about" className="secondary-btn">
          About Institute
        </Link>
      </div>

      <div className="home-grid">
        <article className="small-card">
          <h3>Expert Teachers </h3>


          <p>Experienced staff focused on basics, tests, te regular practice.</p>
        </article>
        <article className="small-card">


          <h3>Weekly Tests</h3>

          <p>Har week progress check karan layi simple assessment system.</p>
        </article>
        <article className="small-card">

          <h3>Career Guidance</h3>
          <p>Students nu right stream te exam preparation ch help mildi aa.</p>
        </article>
      </div>
    </section>
  )
}

export default Home
