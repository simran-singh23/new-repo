function Courses() {
  return (
    <section className="page-card">
      <p className="page-tag">Courses</p>
      <h2>Popular programs for school and competitive exams</h2>
      <p className="page-text">
        Eh section institute de main courses layi aa. Tusi apne real courses te
        fees details baad vich ithay add kar sakde o.
      </p>

      <div className="course-grid">
        <article className="small-card">
          <h3>Class 9-10 Foundation</h3>
          <p>Math, science, te concept building layi regular coaching batches.</p>
        </article>
        <article className="small-card">
          <h3>Class 11-12 Commerce</h3>
          <p>Accounts, economics, business studies te board preparation.</p>
        </article>
        <article className="small-card">
          <h3>Competitive Preparation</h3>
          <p>Basic aptitude, reasoning, te structured test practice classes.</p>
        </article>
      </div>
    </section>
  )
}

export default Courses
