import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Menu from './components/Menu'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <About
        title="Discover Our Culinary Heritage"
        subtitle="Welcome to YumHub, where our culinary journey is a fusion of passion and tradition."
        description="We craft every dish with care, blending fresh quality ingredients to create an unforgettable dining experience."
      />
      <Gallery />
      <Menu />
      <Contact />
      <Footer />
    </div>
  )
}

export default App