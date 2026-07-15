/**
 * ConceptCard
 * A reusable, data-driven section for one concept.
 * Receives a `concept` object (see data/concepts.js) as props
 * and renders the title, definition, analogy, code block, and steps.
 */
function ConceptCard({ concept }) {
  const { id, icon, title, tagline, definition, analogy, color, code, steps } =
    concept

  return (
    <section id={id} className="concept" style={{ '--accent': color }}>
      <div className="container concept__inner">
        <h2 className="concept__title">
          <span className="concept__icon">{icon}</span>
          {title}
        </h2>
        <p className="concept__tagline">{tagline}</p>

        <p className="concept__definition">{definition}</p>
        <p className="concept__analogy">{analogy}</p>

        <div className="concept__columns">
          {/* Code block styled like a dark code editor */}
          <pre className="code-block">
            <code>{code}</code>
          </pre>

          <div className="concept__steps">
            <h3>How it works</h3>
            <ol>
              {steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ConceptCard