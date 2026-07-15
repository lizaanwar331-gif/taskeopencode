/**
 * Recap
 * A summary section with one small comparison card per concept.
 */
function Recap({ concepts }) {
  return (
    <section id="recap" className="recap">
      <div className="container">
        <h2 className="recap__title">Recap</h2>
        <p className="recap__subtitle">
          Here are the three ideas side by side so you can compare them easily.
        </p>

        <div className="recap__grid">
          {concepts.map((c) => (
            <article key={c.id} className="recap__card" style={{ '--accent': c.color }}>
              <div className="recap__card-icon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.definition}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Recap