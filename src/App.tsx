import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import HairCatalog from './components/HairCatalog'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HairCatalog />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
