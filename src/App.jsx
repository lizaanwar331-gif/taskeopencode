import Hero from './components/Hero.jsx'
import ConceptCard from './components/ConceptCard.jsx'
import Recap from './components/Recap.jsx'
import Footer from './components/Footer.jsx'
import { concepts } from './data/concepts.js'
import './App.css'

/**
 * App
 * Top-level page layout.
 * Hero -> three ConceptCards -> Recap -> Footer.
 */
function App() {
  return (
    <>
      <Hero />

      <main>
        {concepts.map((concept) => (
          <ConceptCard key={concept.id} concept={concept} />
        ))}

        <Recap concepts={concepts} />
      </main>

      <Footer />
    </>
  )
}

export default App