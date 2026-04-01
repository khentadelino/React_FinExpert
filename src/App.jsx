import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Services from "./components/Services"
import About from "./components/About"
import Pricing from "./components/Pricing"
import Contacts from "./components/Contacts"
import Footer from "./components/Footer"

function App() {

  return (
      <>
      <Navbar />
      <main>
        <Hero />
        <Services/>
        <About />
        <Pricing />
        <Contacts />
      </main>
      <Footer />
      </>
  )
}

export default App
