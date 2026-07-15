/**
 * Hero
 * The top banner: headline, subtitle, and a call-to-action button
 * that smooth-scrolls (via the browser) to the first concept.
 */
function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">Learn JavaScript Basics the Easy Way</h1>
        <p className="hero__subtitle">
          A friendly, beginner-friendly introduction to three core ideas you'll
          use in every program: <strong>Conditions</strong>,{' '}
          <strong>Loops</strong>, and <strong>Functions</strong>.
        </p>
        <a className="hero__cta" href="#conditions">
          Start Learning
        </a>
      </div>
    </header>
  )
}

export default Hero